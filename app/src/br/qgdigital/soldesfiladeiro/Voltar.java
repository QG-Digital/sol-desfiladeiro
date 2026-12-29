package br.qgdigital.soldesfiladeiro;

import android.webkit.ValueCallback;

// resposta do botão voltar: se o jogo não tinha nada aberto pra fechar, minimiza
class Voltar implements ValueCallback {
    private final MainActivity a;

    Voltar(MainActivity a) { this.a = a; }

    @Override
    public void onReceiveValue(Object r) {
        if (!"true".equals(r)) a.moveTaskToBack(true);
    }
}
