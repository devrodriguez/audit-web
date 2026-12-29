import { Enterprise } from "./enterprise";
import { AuditItem } from "./audit-item";
import { AuditType } from "./auditType";
import { AuditorChangeLog } from "./auditor-change-log";

export interface Audit {
    id: string
    description: string
    status: string
    createdAt: number
    completedAt?: number
    enterprise?: Enterprise
    auditType?: AuditType 
    auditItems: AuditItem[]
    /** Trail de reasignaciones. Solo foto actual; el maestro `auditors` no se modifica. */
    auditorChangeLog?: AuditorChangeLog[]
}
