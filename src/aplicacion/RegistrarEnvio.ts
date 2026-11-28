import { Envio, type DatosDeEnvio } from '../dominio/Envio.ts';
import type { RepositorioDeEnvios } from '../dominio/RepositorioDeEnvios.ts';

export class RegistrarEnvio {
  readonly repositorio: RepositorioDeEnvios;

  constructor(repositorio: RepositorioDeEnvios) {
    this.repositorio = repositorio;
  }

  async ejecutar(datos: DatosDeEnvio) {
    const envio = new Envio(datos);
    return this.repositorio.guardar(envio);
  }
}