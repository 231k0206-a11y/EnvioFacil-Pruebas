import { readFile, writeFile } from 'node:fs/promises';
import type { Envio } from '../../dominio/Envio.ts';
import type {
  EnvioGuardado,
  RepositorioDeEnvios,
} from '../../dominio/RepositorioDeEnvios.ts';

export class RepositorioEnviosArchivo implements RepositorioDeEnvios {
  readonly rutaArchivo: string;

  constructor(rutaArchivo: string) {
    this.rutaArchivo = rutaArchivo;
  }

  async guardar(envio: Envio): Promise<EnvioGuardado> {
    let envios: EnvioGuardado[] = [];

    try {
      const contenido = await readFile(this.rutaArchivo, 'utf-8');
      envios = JSON.parse(contenido) as EnvioGuardado[];
    } catch {
      envios = [];
    }

    const guardado: EnvioGuardado = {
      id: envios.length + 1,
      ...envio.datos,
      estado: envio.estado,
    };

    envios.push(guardado);
    await writeFile(this.rutaArchivo, JSON.stringify(envios, null, 2), 'utf-8');

    return guardado;
  }
}