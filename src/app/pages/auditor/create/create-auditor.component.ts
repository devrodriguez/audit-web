import { Component, OnInit } from '@angular/core';

import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { Observable } from 'rxjs';
import { Auditor } from 'src/app/interfaces/auditor';
import { AuditorService } from 'src/app/services/auditor.service';
import { EditAuditorDialogComponent } from '../edit/edit-auditor-dialog.component';
import { ConfirmationDialogComponent } from 'src/app/components/auditor-delete-confirmation/confirmation-dialog.component';

@Component({
  selector: 'app-auditor',
  templateUrl: './create-auditor.component.html',
  styleUrls: ['./create-auditor.component.scss']
})
export class AuditorComponent implements OnInit {
  public auditors$: Observable<Auditor[]>
  public loading: boolean = false

  constructor(
    private readonly matSnackBar: MatSnackBar,
    private readonly matDialog: MatDialog,
    private readonly auditorSrv: AuditorService
  ) { }

  ngOnInit(): void {
    this.loadAuditors()
  }

  createAuditor() {
    this.loading = true;
    this.matDialog.open(EditAuditorDialogComponent, {
      width: '480px',
      data: {}
    })
    .afterClosed()
    .subscribe(saved => {
      this.loading = false;
      if (saved) {
        this.presentSnackBar('Auditor creado')
        this.loadAuditors()
      }
    })
  }

  deleteAuditor(auditor: Auditor) {
    this.loading = true;
    this.matDialog.open(ConfirmationDialogComponent, {
      width: '400px',
      data: {
        title: 'Confirmar eliminación',
        message: `¿Está seguro de que desea eliminar al auditor "${auditor.name} ${auditor.lastName}"?`,
        confirmText: 'Eliminar',
        cancelText: 'Cancelar'
      }
    }).afterClosed().subscribe((result) => {
      if (!result?.confirmed) {
        this.loading = false;
        return;
      }

      this.auditorSrv
      .removeAuditor(auditor.id)
      .then(res => {
        this.presentSnackBar('Auditor eliminado')
        this.loadAuditors()
      })
      .catch(err => {
        console.error(err)
        this.presentSnackBar('No se pudo eliminar el auditor')
      })
      .finally(() => {
        this.loading = false;
      })
    })
  }

  editAuditor(auditor: Auditor) {
    this.loading = true;
    this.matDialog.open(EditAuditorDialogComponent, {
      width: '480px',
      data: { auditor }
    })
    .afterClosed()
    .subscribe(saved => {
      this.loading = false;
      if (saved) {
        this.presentSnackBar('Auditor actualizado')
      }
    })
  }

  loadAuditors() {
    this.auditors$ = this.auditorSrv.getAuditors()
  }

  /** Event Components */
  presentSnackBar(message: string) {
    this.matSnackBar.open(message, undefined, {
      duration: 3000
    });
  }
}
