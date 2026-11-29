package online.webguruji.gurustudy.audio

import android.media.AudioAttributes
import android.media.AudioFormat
import android.media.AudioTrack
import kotlin.concurrent.thread
import kotlin.random.Random

/**
 * Vol 1 Prompt 33: Zero-bloat synthesized ambient soundscapes (Light Rain, Brown Noise, Library Hum)
 * using Android AudioTrack so APK stays lean under 15 MB.
 */
class AmbientSoundPlayer {

    @Volatile
    private var isPlaying = false
    private var audioTrack: AudioTrack? = null

    fun start(mode: String) {
        stop()
        if (mode == "Off") return
        isPlaying = true

        thread(isDaemon = true, name = "GuruAmbientAudio") {
            val sampleRate = 16000
            val bufSize = AudioTrack.getMinBufferSize(
                sampleRate,
                AudioFormat.CHANNEL_OUT_MONO,
                AudioFormat.ENCODING_PCM_16BIT
            ).coerceAtLeast(2048)

            val track = AudioTrack.Builder()
                .setAudioAttributes(
                    AudioAttributes.Builder()
                        .setUsage(AudioAttributes.USAGE_MEDIA)
                        .setContentType(AudioAttributes.CONTENT_TYPE_MUSIC)
                        .build()
                )
                .setAudioFormat(
                    AudioFormat.Builder()
                        .setEncoding(AudioFormat.ENCODING_PCM_16BIT)
                        .setSampleRate(sampleRate)
                        .setChannelMask(AudioFormat.CHANNEL_OUT_MONO)
                        .build()
                )
                .setBufferSizeInBytes(bufSize)
                .setTransferMode(AudioTrack.MODE_STREAM)
                .build()

            audioTrack = track
            track.play()

            val buffer = ShortArray(bufSize / 2)
            var lastOut = 0.0
            while (isPlaying) {
                for (i in buffer.indices) {
                    val white = Random.nextDouble(-1.0, 1.0)
                    lastOut = when (mode) {
                        "Brown Noise" -> (lastOut + 0.02 * white) / 1.02
                        "Light Rain" -> (lastOut + 0.08 * white) / 1.08
                        else -> (lastOut + 0.04 * white) / 1.04 // Library Hum
                    }
                    val gain = if (mode == "Brown Noise") 9000.0 else 5500.0
                    buffer[i] = (lastOut * gain).toInt().coerceIn(Short.MIN_VALUE.toInt(), Short.MAX_VALUE.toInt()).toShort()
                }
                if (isPlaying) {
                    track.write(buffer, 0, buffer.size)
                }
            }
        }
    }

    fun stop() {
        isPlaying = false
        try {
            audioTrack?.pause()
            audioTrack?.flush()
            audioTrack?.release()
        } catch (_: Exception) {
        } finally {
            audioTrack = null
        }
    }
}
