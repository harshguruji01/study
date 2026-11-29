package online.webguruji.gurustudy.security

import android.content.Context
import android.security.keystore.KeyGenParameterSpec
import android.security.keystore.KeyProperties
import online.webguruji.gurustudy.data.repository.StudyRepository
import java.security.KeyStore
import java.util.Base64
import java.util.UUID
import javax.crypto.Cipher
import javax.crypto.KeyGenerator
import javax.crypto.Mac
import javax.crypto.SecretKey
import javax.crypto.spec.GCMParameterSpec
import javax.crypto.spec.SecretKeySpec

/**
 * Vol 2 Module 15 & 16 (Prompts 73, 76, 77, 78, 79):
 * Hardware-Backed AndroidKeyStore AES-256-GCM Encryption, In-Memory DRM,
 * HMAC-SHA256 Anti-Replay Request Signing, and SecureLogoutManager.
 */
object CryptoAndDrmManager {

    private const val KEYSTORE_ALIAS = "gurustudy_master_aes_key"
    private const val ANDROID_KEYSTORE = "AndroidKeyStore"
    private const val AES_GCM_TRANSFORMATION = "AES/GCM/NoPadding"

    private fun getOrCreateMasterKey(): SecretKey {
        val ks = KeyStore.getInstance(ANDROID_KEYSTORE).apply { load(null) }
        val existing = ks.getKey(KEYSTORE_ALIAS, null) as? SecretKey
        if (existing != null) return existing

        val keyGen = KeyGenerator.getInstance(KeyProperties.KEY_ALGORITHM_AES, ANDROID_KEYSTORE)
        val spec = KeyGenParameterSpec.Builder(
            KEYSTORE_ALIAS,
            KeyProperties.PURPOSE_ENCRYPT or KeyProperties.PURPOSE_DECRYPT
        )
            .setBlockModes(KeyProperties.BLOCK_MODE_GCM)
            .setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE)
            .setKeySize(256)
            .build()
        keyGen.init(spec)
        return keyGen.generateKey()
    }

    /** Prompt 78: Encrypt PDF/Notes bytes before writing to disk. */
    fun encryptBytes(plainBytes: ByteArray): ByteArray {
        val cipher = Cipher.getInstance(AES_GCM_TRANSFORMATION)
        cipher.init(Cipher.ENCRYPT_MODE, getOrCreateMasterKey())
        val iv = cipher.iv // 12 bytes
        val cipherText = cipher.doFinal(plainBytes)
        return byteArrayOf(iv.size.toByte()) + iv + cipherText
    }

    /** Prompt 78: Decrypt DRM bytes strictly in memory (never writing plaintext to disk). */
    fun decryptBytesToMemory(encryptedBlob: ByteArray): ByteArray {
        if (encryptedBlob.size < 14) return ByteArray(0)
        val ivLen = encryptedBlob[0].toInt() and 0xFF
        val iv = encryptedBlob.copyOfRange(1, 1 + ivLen)
        val cipherText = encryptedBlob.copyOfRange(1 + ivLen, encryptedBlob.size)
        val cipher = Cipher.getInstance(AES_GCM_TRANSFORMATION)
        cipher.init(Cipher.DECRYPT_MODE, getOrCreateMasterKey(), GCMParameterSpec(128, iv))
        return cipher.doFinal(cipherText)
    }

    /** Prompt 73: HMAC-SHA256 Request Signing + Anti-Replay Nonce + UTC Timestamp. */
    fun signRequestPayload(
        method: String,
        path: String,
        bodyJson: String,
        secretKeyBytes: ByteArray
    ): Map<String, String> {
        val nonce = UUID.randomUUID().toString()
        val timestampUtc = (System.currentTimeMillis() / 1000L).toString()
        val bodyHash = java.security.MessageDigest.getInstance("SHA-256")
            .digest(bodyJson.toByteArray(Charsets.UTF_8))
            .joinToString("") { "%02x".format(it) }

        val canonical = "$method\n$path\n$timestampUtc\n$nonce\n$bodyHash"
        val mac = Mac.getInstance("HmacSHA256")
        mac.init(SecretKeySpec(secretKeyBytes, "HmacSHA256"))
        val sig = Base64.getEncoder().encodeToString(mac.doFinal(canonical.toByteArray(Charsets.UTF_8)))

        return mapOf(
            "X-Guru-Timestamp" to timestampUtc,
            "X-Guru-Nonce" to nonce,
            "X-Guru-Signature" to sig
        )
    }

    /** Prompt 79: Ephemeral cache & complete logout wipe. */
    fun secureLogoutWipe(context: Context) {
        try {
            StudyRepository(context).resetAllData()
            context.cacheDir.listFiles()?.forEach { it.deleteRecursively() }
            val ks = KeyStore.getInstance(ANDROID_KEYSTORE).apply { load(null) }
            if (ks.containsAlias(KEYSTORE_ALIAS)) {
                ks.deleteEntry(KEYSTORE_ALIAS)
            }
        } catch (_: Exception) {
        }
    }
}
