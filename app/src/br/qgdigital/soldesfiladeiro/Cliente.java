package br.qgdigital.soldesfiladeiro;

import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebView;
import android.webkit.WebViewClient;

// faltou memória: abre o jogo de novo em vez de fechar o app
class Cliente extends WebViewClient {
    private final MainActivity a;

    Cliente(MainActivity a) { this.a = a; }

    @Override
    public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
        a.web = null;
        v.destroy();
        a.recreate();
        return true;
    }
}
