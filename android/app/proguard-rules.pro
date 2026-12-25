# Keep Capacitor bridge, plugins, and JavaScript interfaces intact under R8 minification
-keep class com.getcapacitor.** { *; }
-keep class * extends com.getcapacitor.Plugin { *; }
-keep class com.capacitorjs.plugins.** { *; }
-keep class com.micronationchaos.game.** { *; }

-keepattributes *Annotation*,Signature,InnerClasses,EnclosingMethod,JavascriptInterface
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
    @com.getcapacitor.PluginMethod <methods>;
}

# Preserve readable line numbers for Google Play Console crash symbolication
-keepattributes SourceFile,LineNumberTable
