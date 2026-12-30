import { Pipe, PipeTransform } from '@angular/core';

const STATUS_LABELS: Record<string, string> = {
  pending: 'Pendiente',
  completed: 'Completada',
};

export function getAuditStatusLabel(status: string): string {
  if (!status) {
    return '';
  }

  return STATUS_LABELS[status.toLowerCase()] ?? status;
}

@Pipe({
  name: 'auditStatus'
})
export class AuditStatusPipe implements PipeTransform {
  transform(status: string): string {
    return getAuditStatusLabel(status);
  }
}
