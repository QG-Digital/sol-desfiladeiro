package br.qgdigital.soldesfiladeiro;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageInstaller;

// resposta do instalador do Android: pede a confirmacao da pessoa ou conta que nao deu
public class Recebe extends BroadcastReceiver {
    static Atual quem;
    static MainActivity tela;

    @Override
    public void onReceive(Context c, Intent i) {
        int st = i.getIntExtra(PackageInstaller.EXTRA_STATUS, PackageInstaller.STATUS_FAILURE);
        if (st == PackageInstaller.STATUS_SUCCESS) return;
        if (st == PackageInstaller.STATUS_PENDING_USER_ACTION) {
            Intent p = i.getParcelableExtra(Intent.EXTRA_INTENT);
            try { if (p != null && tela != null) { tela.startActivity(p); return; } } catch (Exception e) { }
        }
        if (quem != null) quem.erro(st == PackageInstaller.STATUS_FAILURE_ABORTED ? "cancelou" : st == PackageInstaller.STATUS_FAILURE_STORAGE ? "espaco" : "instalar");
    }
}
