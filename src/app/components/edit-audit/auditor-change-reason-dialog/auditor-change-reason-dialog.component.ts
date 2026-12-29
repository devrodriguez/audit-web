import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

import { Auditor } from 'src/app/interfaces/auditor';

export interface AuditorChangeReasonData {
  prevAuditor?: Auditor | null;
  newAuditor?: Auditor | null;
  auditItemName?: string;
}

@Component({
  selector: 'app-auditor-change-reason-dialog',
  templateUrl: './auditor-change-reason-dialog.component.html',
  styleUrls: ['./auditor-change-reason-dialog.component.scss'],
})
export class AuditorChangeReasonDialogComponent implements OnInit {
  reasonForm: FormGroup;

  constructor(
    private readonly fb: FormBuilder,
    private readonly dialogRef: MatDialogRef<AuditorChangeReasonDialogComponent, string | null>,
    @Inject(MAT_DIALOG_DATA) public data: AuditorChangeReasonData
  ) { }

  ngOnInit(): void {
    this.reasonForm = this.fb.group({
      reason: ['', [Validators.required, Validators.minLength(3)]],
    });
  }

  confirm(): void {
    if (this.reasonForm.invalid) return;
    this.dialogRef.close(this.reasonForm.value.reason.trim());
  }

  cancel(): void {
    this.dialogRef.close(null);
  }
}
