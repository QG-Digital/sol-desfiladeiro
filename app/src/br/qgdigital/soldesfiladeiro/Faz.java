package br.qgdigital.soldesfiladeiro;

// um servico da atualizacao rodando fora da tela (ou de volta nela, no caso do JS)
class Faz implements Runnable, Passo {
    static final int JS = 0, PROCURA = 1, BAIXA = 2, INSTALA = 3;
    final Atual q;
    final int que;
    String x, y;
    int n, t;

    Faz(Atual q, int que) { this.q = q; this.que = que; }

    @Override public void run() {
        if (que == JS) q.roda(x);
        else if (que == PROCURA) q.busca();
        else if (que == BAIXA) q.traz(this);
        else q.instala();
    }

    @Override public void anda(long feito, long total) { q.js("anda", feito + "," + total); }
}
