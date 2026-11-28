import type { DatosDeEnvio, Envio, EstadoEnvio } from './Envio.ts';

export interface EnvioGuardado extends DatosDeEnvio {
  id: number;
  estado: EstadoEnvio;
}

export interface RepositorioDeEnvios {
  guardar(envio: Envio): Promise<EnvioGuardado>;
}