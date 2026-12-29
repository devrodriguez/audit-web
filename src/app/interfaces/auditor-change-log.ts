import { Auditor } from "./auditor";

/**
 * Trail de reasignación de auditor en una auditoría `pending`.
 * El documento maestro en `auditors` NUNCA se toca: solo cambia
 * la foto actual embebida en `Audit.auditItems[i].auditor`.
 * Cada entrada conserva prev + next para trazabilidad ISO 19011.
 */
export interface AuditorChangeLog {
    auditId: string;
    auditItemId?: string;
    auditItemName?: string;
    prevAuditor?: Auditor | null;
    newAuditor?: Auditor | null;
    changedBy?: string;
    changedAt: number;
    reason: string;
}
