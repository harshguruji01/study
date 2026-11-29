# Vol 1 Prompt 46 & Vol 2 Prompt 70: Production R8/ProGuard Rules for GuruStudy
-keepattributes *Annotation*,Signature,InnerClasses,EnclosingMethod
-dontwarn okio.**
-dontwarn javax.annotation.**

# Preserve Gson Data Models & Serialization
-keep class online.webguruji.gurustudy.data.model.** { *; }
-keepclassmembers class online.webguruji.gurustudy.data.model.** { *; }

# Preserve Security & JNI Native Entry Points
-keepclasseswithmembernames class * {
    native <methods>;
}
-keep class online.webguruji.gurustudy.security.** { *; }

# Strip verbose debug logs in release builds
-assumenosideeffects class android.util.Log {
    public static boolean isLoggable(java.lang.String, int);
    public static int v(...);
    public static int d(...);
    public static int i(...);
}
