import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from "@tailwindcss/vite";
import {fileURLToPath, URL} from "url";
import dts from "vite-plugin-dts";
import { useDateFormat, useNow } from "@vueuse/core";

const formatted = useDateFormat(useNow(), "YYYY-MM-DD HH:mm:ss");


export default defineConfig({
    plugins: [vue(), tailwindcss(), dts({ insertTypesEntry: true })],
    define: {
        "import.meta.env.VITE_APP_RELEASE_DATE": JSON.stringify(formatted.value),
    },
    resolve: {
        alias: {
            "@": fileURLToPath(new URL("./src", import.meta.url)),},
    },
})
