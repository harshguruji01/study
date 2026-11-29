package online.webguruji.gurustudy.ai

import com.google.gson.Gson
import com.google.gson.JsonObject
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import java.io.BufferedReader
import java.io.InputStreamReader
import java.io.OutputStreamWriter
import java.net.HttpURLConnection
import java.net.URL

sealed class AiResponseResult {
    data class Success(val text: String, val isLiveAi: Boolean = true, val provider: String = "Gemini") : AiResponseResult()
    data class Unavailable(val message: String) : AiResponseResult()
    data class Error(val error: String) : AiResponseResult()
}

/**
 * Vol 1 Prompts 21, 23, 24: Multi-Provider AI Client (Gemini + NVIDIA NIM / ai.webguruji.online proxy)
 * with automatic failover and NCERT Class 10 guardrails.
 */
class GeminiAiHelper {

    private val gson = Gson()

    suspend fun generateStudyExplanation(
        apiKey: String,
        query: String,
        mode: String,
        language: String = "en",
        chapterContext: String = "",
        nimProxyUrl: String = ""
    ): AiResponseResult = withContext(Dispatchers.IO) {
        if (apiKey.isBlank() && nimProxyUrl.isBlank()) {
            return@withContext AiResponseResult.Unavailable(
                "AI API Key is not configured. Enter your Gemini API key in Settings or below to activate live GuruAI."
            )
        }

        val langInstruction = if (language == "hi") {
            "Explain in clear, simple conversational Hindi/Hinglish suitable for CBSE Class 10 students."
        } else {
            "Explain in clear, standard English suitable for CBSE Class 10 board examinations."
        }

        val modeInstruction = when (mode) {
            "Step-by-Step" -> "Provide step-by-step mathematical working or scientific reaction breakdown with clear steps (Given, Formula, Calculation, Final Answer)."
            "Hint First" -> "Do NOT reveal the full answer immediately. Provide 'Hint 1 (Basic Concept)' and 'Hint 2 (Formula/Approach)' to encourage active recall."
            "Revision Summary" -> "Provide a crisp, high-yield CBSE revision summary with key formulas, definitions, and 2 likely board exam questions."
            "Mistake Coach" -> "Explain why students commonly make mistakes on this topic and provide a mnemonic or safety check to avoid losing marks."
            else -> "Explain this concept in simple, intuitive terms strictly aligned with the NCERT Class 10 textbook."
        }

        val systemPrompt = "You are GuruStudy AI Study Assistant strictly for CBSE Class 10 NCERT (2026-2027 Session). Stay strictly academic. $langInstruction $modeInstruction Context: $chapterContext. Question: $query"

        // Primary: Gemini API
        if (apiKey.isNotBlank()) {
            val geminiRes = callGeminiText(apiKey, systemPrompt)
            if (geminiRes is AiResponseResult.Success) return@withContext geminiRes
            // Automatic failover to proxy/NIM if configured
            if (nimProxyUrl.isNotBlank()) {
                val nimRes = callNimProxy(nimProxyUrl, systemPrompt)
                if (nimRes is AiResponseResult.Success) return@withContext nimRes
            }
            return@withContext geminiRes
        }

        return@withContext callNimProxy(nimProxyUrl, systemPrompt)
    }

    /**
     * Vol 1 Prompt 24: Multimodal Photo Doubt Solver (Gemini Vision).
     */
    suspend fun solvePhotoDoubt(
        apiKey: String,
        base64Jpeg: String,
        extraPrompt: String = "Solve this CBSE Class 10 problem step-by-step."
    ): AiResponseResult = withContext(Dispatchers.IO) {
        if (apiKey.isBlank()) {
            return@withContext AiResponseResult.Unavailable("Add your Gemini API key in Settings to use Photo Doubt Solver.")
        }
        try {
            val endpoint = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey.trim()}"
            val conn = (URL(endpoint).openConnection() as HttpURLConnection).apply {
                requestMethod = "POST"
                setRequestProperty("Content-Type", "application/json; charset=UTF-8")
                connectTimeout = 20000
                readTimeout = 25000
                doOutput = true
            }
            val promptText = "You are GuruBot, a CBSE Class 10 NCERT board tutor. Read the handwritten or printed problem in this image and solve it strictly in CBSE board format: Given, Formula/Concept, Step-by-Step Calculation, Final Answer. $extraPrompt"
            val jsonBody = """
                {
                  "contents": [{
                    "parts": [
                      { "text": ${gson.toJson(promptText)} },
                      { "inline_data": { "mime_type": "image/jpeg", "data": "$base64Jpeg" } }
                    ]
                  }],
                  "generationConfig": { "temperature": 0.2, "maxOutputTokens": 900 }
                }
            """.trimIndent()
            OutputStreamWriter(conn.outputStream, "UTF-8").use { it.write(jsonBody); it.flush() }

            if (conn.responseCode == HttpURLConnection.HTTP_OK) {
                val responseStr = BufferedReader(InputStreamReader(conn.inputStream, "UTF-8")).use { it.readText() }
                val rootObj = gson.fromJson(responseStr, JsonObject::class.java)
                val text = rootObj.getAsJsonArray("candidates")?.get(0)?.asJsonObject
                    ?.getAsJsonObject("content")?.getAsJsonArray("parts")?.get(0)?.asJsonObject
                    ?.get("text")?.asString ?: "Could not extract solution."
                AiResponseResult.Success(text, isLiveAi = true, provider = "Gemini Vision")
            } else {
                AiResponseResult.Error("Vision API error HTTP ${conn.responseCode}. Please check API key.")
            }
        } catch (e: Exception) {
            AiResponseResult.Error("Photo Doubt Solver network error: ${e.localizedMessage ?: "Offline"}")
        }
    }

    private fun callGeminiText(apiKey: String, prompt: String): AiResponseResult {
        return try {
            val endpoint = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey.trim()}"
            val conn = (URL(endpoint).openConnection() as HttpURLConnection).apply {
                requestMethod = "POST"
                setRequestProperty("Content-Type", "application/json; charset=UTF-8")
                connectTimeout = 15000
                readTimeout = 20000
                doOutput = true
            }
            val jsonBody = """
                {
                  "contents": [{ "parts": [{ "text": ${gson.toJson(prompt)} }] }],
                  "generationConfig": { "temperature": 0.3, "maxOutputTokens": 800 }
                }
            """.trimIndent()
            OutputStreamWriter(conn.outputStream, "UTF-8").use { it.write(jsonBody); it.flush() }

            if (conn.responseCode == HttpURLConnection.HTTP_OK) {
                val responseStr = BufferedReader(InputStreamReader(conn.inputStream, "UTF-8")).use { it.readText() }
                val rootObj = gson.fromJson(responseStr, JsonObject::class.java)
                val answerText = rootObj.getAsJsonArray("candidates")?.get(0)?.asJsonObject
                    ?.getAsJsonObject("content")?.getAsJsonArray("parts")?.get(0)?.asJsonObject
                    ?.get("text")?.asString ?: "No response generated."
                AiResponseResult.Success(answerText, isLiveAi = true, provider = "Gemini")
            } else {
                AiResponseResult.Error("Gemini API returned HTTP ${conn.responseCode}. Verify your API key.")
            }
        } catch (e: Exception) {
            AiResponseResult.Error("Unable to reach Gemini: ${e.localizedMessage ?: "Network error"}")
        }
    }

    private fun callNimProxy(proxyUrl: String, prompt: String): AiResponseResult {
        return try {
            val conn = (URL(proxyUrl).openConnection() as HttpURLConnection).apply {
                requestMethod = "POST"
                setRequestProperty("Content-Type", "application/json; charset=UTF-8")
                connectTimeout = 15000
                readTimeout = 20000
                doOutput = true
            }
            val body = gson.toJson(mapOf("prompt" to prompt, "grade" to "Class 10 CBSE"))
            OutputStreamWriter(conn.outputStream, "UTF-8").use { it.write(body); it.flush() }
            if (conn.responseCode == HttpURLConnection.HTTP_OK) {
                val responseStr = BufferedReader(InputStreamReader(conn.inputStream, "UTF-8")).use { it.readText() }
                val obj = gson.fromJson(responseStr, JsonObject::class.java)
                val answer = obj.get("text")?.asString ?: responseStr
                AiResponseResult.Success(answer, isLiveAi = true, provider = "NVIDIA NIM Proxy")
            } else {
                AiResponseResult.Error("Failover proxy error HTTP ${conn.responseCode}")
            }
        } catch (e: Exception) {
            AiResponseResult.Error("Proxy unreachable: ${e.localizedMessage ?: "Offline"}")
        }
    }
}
