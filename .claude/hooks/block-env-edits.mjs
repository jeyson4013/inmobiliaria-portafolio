// Hook PreToolUse: impide que Claude lea, edite o use en comandos los archivos de secretos
// (.env, .env.local, backend/.env, .env.production…). Permite .env.example (plantilla sin valores).
// Salida 2 = bloquear y explicar el motivo a Claude.
import { basename } from 'node:path';

/** `.env` o `.env.<algo>` como nombre de archivo, salvo `.env.example`. No coincide con `process.env`. */
const ENV_REFERENCE = /(?<![\w.])\.env(?:\.(?!example\b)[\w-]+)?(?![\w.-])/i;

function isProtectedFileName(path) {
  const name = basename(String(path).replace(/\\/g, '/')).toLowerCase();
  return (name === '.env' || name.startsWith('.env.')) && name !== '.env.example';
}

function block(reason) {
  process.stderr.write(
    `Bloqueado por el hook del proyecto: ${reason} Los archivos .env contienen secretos y solo los maneja el usuario. ` +
      'Si falta una variable, agrégala (sin valor) a .env.example y pide al usuario que la complete.\n',
  );
  process.exit(2);
}

let raw = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (chunk) => (raw += chunk));
process.stdin.on('end', () => {
  let input;
  try {
    input = JSON.parse(raw);
  } catch {
    block('no se pudo leer la entrada del hook (se bloquea por seguridad).');
  }
  const tool = String(input?.tool_name ?? '');
  const toolInput = input?.tool_input ?? {};

  // Herramientas de archivos: Read, Edit, Write, MultiEdit, NotebookEdit, Grep (path).
  const paths = [toolInput.file_path, toolInput.notebook_path, toolInput.path].filter(Boolean);
  const hit = paths.find(isProtectedFileName);
  if (hit) block(`${tool} sobre "${basename(String(hit).replace(/\\/g, '/'))}".`);

  // Shell: cualquier comando que mencione un archivo .env protegido.
  if ((tool === 'Bash' || tool === 'PowerShell') && ENV_REFERENCE.test(String(toolInput.command ?? ''))) {
    block(`el comando ${tool} menciona un archivo .env protegido.`);
  }
  process.exit(0);
});
