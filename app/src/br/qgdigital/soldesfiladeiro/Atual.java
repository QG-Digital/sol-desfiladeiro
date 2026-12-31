package br.qgdigital.soldesfiladeiro;

import android.app.PendingIntent;
import android.content.Intent;
import android.content.pm.PackageInfo;
import android.content.pm.PackageInstaller;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;
import android.webkit.JavascriptInterface;
import java.io.File;
import java.io.FileInputStream;
import java.io.InputStream;
import java.io.OutputStream;
import org.json.JSONObject;

// atualizacao de dentro do jogo. Sem internet nada disso atrapalha: o jogo abre igual
class Atual {
    private final MainActivity a;
    private volatile boolean ocupado;
    private volatile boolean esperaPermissao;

    Atual(MainActivity a) { this.a = a; }

    void js(String nome, String arg) {
        Faz f = new Faz(this, Faz.JS);
        f.x = "window.ATU&&ATU." + nome + "(" + arg + ")";
        a.runOnUiThread(f);
    }

    void roda(String codigo) { if (a.web != null) a.web.evaluateJavascript(codigo, null); }

    void erro(String qual) { ocupado = false; js("erro", JSONObject.quote(qual)); }

    private File arquivo() { return new File(a.getCacheDir(), "atualizacao.apk"); }

    @JavascriptInterface
    public String versao() {
        try {
            PackageInfo p = a.getPackageManager().getPackageInfo(a.getPackageName(), 0);
            return p.versionCode + "|" + p.versionName;
        } catch (Exception e) { return "0|"; }
    }

    @JavascriptInterface
    public void procura() { new Thread(new Faz(this, Faz.PROCURA)).start(); }

    void busca() {
        try { js("veio", JSONObject.quote(Rede.texto(Rede.CASA + "main/versao.json"))); }
        catch (Exception e) { js("veio", "null"); }
    }

    @JavascriptInterface
    public void baixa(String url, String sha, int codigo, int total) {
        if (ocupado) return;
        ocupado = true;
        Faz f = new Faz(this, Faz.BAIXA);
        f.x = url; f.y = sha; f.n = codigo; f.t = total;
        new Thread(f).start();
    }

    void traz(Faz z) {
        File f = arquivo();
        try {
            Rede.baixa(z.x, z.y, z.t, f, z);
            PackageInfo p = a.getPackageManager().getPackageArchiveInfo(f.getPath(), 0);
            if (p == null || !a.getPackageName().equals(p.packageName) || p.versionCode != z.n) {
                f.delete();
                erro("arquivo");
                return;
            }
        } catch (Exception e) {
            erro("conferencia".equals(e.getMessage()) ? "arquivo" : "internet");
            return;
        }
        pede();
    }

    // o Android so deixa instalar depois que a pessoa libera o jogo nas configuracoes (uma vez so)
    private void pede() {
        if (Build.VERSION.SDK_INT >= 26 && !a.getPackageManager().canRequestPackageInstalls()) {
            esperaPermissao = true;
            js("permissao", "");
            return;
        }
        instala();
    }

    @JavascriptInterface
    public void abrePermissao() {
        try {
            a.startActivity(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + a.getPackageName())));
        } catch (Exception e) { esperaPermissao = false; erro("permissao"); }
    }

    @JavascriptInterface
    public void desiste() { esperaPermissao = false; ocupado = false; }

    void voltou() {
        if (!esperaPermissao || Build.VERSION.SDK_INT < 26 || !a.getPackageManager().canRequestPackageInstalls()) return;
        esperaPermissao = false;
        new Thread(new Faz(this, Faz.INSTALA)).start();
    }

    void instala() {
        PackageInstaller.Session s = null;
        try {
            js("instala", "");
            File f = arquivo();
            PackageInstaller pi = a.getPackageManager().getPackageInstaller();
            PackageInstaller.SessionParams q = new PackageInstaller.SessionParams(PackageInstaller.SessionParams.MODE_FULL_INSTALL);
            q.setAppPackageName(a.getPackageName());
            q.setSize(f.length());
            int id = pi.createSession(q);
            s = pi.openSession(id);
            try (InputStream in = new FileInputStream(f); OutputStream o = s.openWrite("jogo", 0, f.length())) {
                byte[] b = new byte[65536];
                int n;
                while ((n = in.read(b)) > 0) o.write(b, 0, n);
                s.fsync(o);
            }
            Recebe.quem = this;
            Recebe.tela = a;
            Intent i = new Intent(a, Recebe.class).setPackage(a.getPackageName());
            int fl = PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= 31 ? PendingIntent.FLAG_MUTABLE : 0);
            s.commit(PendingIntent.getBroadcast(a, id, i, fl).getIntentSender());
            s.close();
        } catch (Exception e) {
            if (s != null) try { s.abandon(); } catch (Exception x) { }
            erro("instalar");
        }
    }
}
