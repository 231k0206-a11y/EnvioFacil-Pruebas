export type EstadoEnvio = 'registrado' | 'en tránsito' | 'en reparto' | 'entregado';

export interface DatosDeEnvio {
  remitente: string;
  destinatario: string;
  direccionDestino: string;
  pesoKg: number;
}

export class Envio {
  estado: EstadoEnvio = 'registrado';
  readonly destinatario: string;
  readonly datos: DatosDeEnvio;

  constructor(datos: DatosDeEnvio) {
    if (!datos.remitente || !datos.destinatario) {
      throw new Error('Faltan datos obligatorios: remitente, destinatario');
    }

    if (!datos.direccionDestino) {
      throw new Error('Falta dirección de destino');
    }

    if (datos.pesoKg <= 0) {
      throw new Error('El peso debe ser mayor que cero.');
    }

    this.datos = datos;
    this.destinatario = datos.destinatario;
  }

  cambiarEstado(nuevoEstado: EstadoEnvio): void {
    if (this.estado === 'entregado') {
      throw new Error('Un envío entregado ya no cambia de estado');
    }
    this.estado = nuevoEstado;
  }
}