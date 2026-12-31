package br.qgdigital.soldesfiladeiro;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.security.MessageDigest;

// conversa com o GitHub. So Java puro, pra dar pra testar fora do celular
class Rede {
    static final String CASA = "https://raw.githubusercontent.com/QG-Digital/sol-desfiladeiro/";
    static final long LIMITE = 80L * 1024 * 1024;

    private static HttpURLConnection abre(String url) throws IOException {
        // so baixa do nosso GitHub, nunca de outro lugar
        if (!url.startsWith(CASA) || url.contains("..") || url.contains("\\")) throw new IOException("endereco");
        HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
        c.setConnectTimeout(8000);
        c.setReadTimeout(15000);
        c.setInstanceFollowRedirects(false);
        c.setUseCaches(false);
        if (c.getResponseCode() != 200) { c.disconnect(); throw new IOException("http"); }
        return c;
    }

    static String texto(String url) throws IOException {
        HttpURLConnection c = abre(url);
        try (InputStream in = c.getInputStream()) {
            ByteArrayOutputStream o = new ByteArrayOutputStream();
            byte[] b = new byte[4096];
            int n;
            while ((n = in.read(b)) > 0) {
                o.write(b, 0, n);
                if (o.size() > 65536) throw new IOException("grande");
            }
            return o.toString("UTF-8");
        } finally { c.disconnect(); }
    }

    // baixa e confere a impressao digital do arquivo. Se nao bater, apaga
    static void baixa(String url, String sha, long total, File f, Passo p) throws Exception {
        HttpURLConnection c = abre(url);
        MessageDigest m = MessageDigest.getInstance("SHA-256");
        boolean ok = false;
        try (InputStream in = c.getInputStream(); OutputStream o = new FileOutputStream(f)) {
            byte[] b = new byte[32768];
            long feito = 0, avisado = 0;
            int n;
            while ((n = in.read(b)) > 0) {
                o.write(b, 0, n);
                m.update(b, 0, n);
                feito += n;
                if (feito > LIMITE) throw new IOException("grande");
                if (feito - avisado > 60000) { avisado = feito; p.anda(feito, total); }
            }
            o.flush();
            StringBuilder s = new StringBuilder();
            for (byte x : m.digest()) s.append(String.format("%02x", x & 255));
            if (!s.toString().equalsIgnoreCase(sha)) throw new IOException("conferencia");
            ok = true;
            p.anda(feito, feito);
        } finally {
            c.disconnect();
            if (!ok) f.delete();
        }
    }
}
