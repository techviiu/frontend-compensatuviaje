# Guía de Migración a Nueva Estructura

## 📋 Resumen

El proyecto ha sido reorganizado en dos carpetas principales:

```
compensatuviajelanding/
├── compensatuviajefront/    # ✅ Frontend React (antes: client/)
├── compensatuviajeback/     # ✅ Backend Express (antes: Compensatuviaje-Backend-main/backend/)
└── README.md
```

## ✅ Cambios Completados

### Archivos Movidos

1. **Frontend**: `client/` → `compensatuviajefront/`
   - Todos los archivos del frontend React
   - Archivos `.env`, `.env.example`, `.gitignore`
   - Carpetas `public/`, `src/`
   - `package.json`, `package-lock.json`

2. **Backend**: `Compensatuviaje-Backend-main/backend/` → `compensatuviajeback/`
   - Todos los archivos del backend Express
   - Carpeta `prisma/` con schema y migraciones
   - Carpeta `src/` con módulos, config, utils
   - `server.js`, `package.json`

### Archivos Nuevos Creados

- `README.md` (raíz) - Documentación principal del proyecto
- `compensatuviajefront/README.md` - Documentación del frontend
- `compensatuviajeback/README.md` - Documentación del backend
- `.gitignore` (raíz) - Actualizado con la nueva estructura

### Archivos Eliminados

- ✅ `server/` - Backend viejo (ya no necesario)
- ✅ `package.json` y `package-lock.json` de la raíz (no usados)
- ✅ `node_modules/` de la raíz (no necesarios)
- ✅ Archivos `.md` de documentación vieja del frontend

## 🚨 Carpetas Pendientes de Eliminar Manualmente

Estas carpetas NO pudieron ser eliminadas automáticamente porque están siendo usadas por algún proceso (probablemente VSCode o terminal):

### 1. `client/` (carpeta vieja del frontend)

**¿Qué hacer?**
1. Cerrar VSCode completamente
2. Cerrar todas las terminales que apunten a esta carpeta
3. Eliminar manualmente:
   ```powershell
   Remove-Item -Path "E:\CHAMBA\ChambaChile\compensatuviajelanding\client" -Recurse -Force
   ```

**Alternativa**: Eliminar desde el explorador de Windows
- Navegar a `E:\CHAMBA\ChambaChile\compensatuviajelanding\`
- Eliminar la carpeta `client\` manualmente

### 2. `Compensatuviaje-Backend-main/` (carpeta vieja del backend)

**¿Qué hacer?**
1. Cerrar VSCode completamente
2. Cerrar todas las terminales que apunten a esta carpeta
3. Eliminar manualmente:
   ```powershell
   Remove-Item -Path "E:\CHAMBA\ChambaChile\compensatuviajelanding\Compensatuviaje-Backend-main" -Recurse -Force
   ```

**Alternativa**: Eliminar desde el explorador de Windows
- Navegar a `E:\CHAMBA\ChambaChile\compensatuviajelanding\`
- Eliminar la carpeta `Compensatuviaje-Backend-main\` manualmente

## 📝 Actualizar Referencias

### VSCode Workspace

Si tienes un archivo `.code-workspace`, actualiza las rutas:

```json
{
  "folders": [
    {
      "name": "Frontend",
      "path": "./compensatuviajefront"
    },
    {
      "name": "Backend",
      "path": "./compensatuviajeback"
    }
  ]
}
```

### Scripts de Desarrollo

Actualiza tus comandos para usar las nuevas rutas:

```bash
# Frontend
cd compensatuviajefront
npm start

# Backend
cd compensatuviajeback
npm run dev
```

## 🔄 Instalación Después de la Migración

### Primera vez después de la migración:

```bash
# 1. Frontend
cd compensatuviajefront
npm install
cp .env.example .env
# Editar .env si es necesario
npm start

# 2. Backend
cd compensatuviajeback
npm install
cp .env.example .env
# Configurar DATABASE_URL y otros en .env
npx prisma generate
npx prisma migrate dev
npm run dev
```

## ✅ Verificación

### Checklist de Verificación

- [ ] Carpeta `compensatuviajefront/` existe y contiene todo el código del frontend
- [ ] Carpeta `compensatuviajeback/` existe y contiene todo el código del backend
- [ ] Frontend corre correctamente en `http://localhost:3000`
- [ ] Backend corre correctamente en `http://localhost:3001`
- [ ] Ambas apps se comunican correctamente
- [ ] Carpeta `client/` vieja eliminada
- [ ] Carpeta `Compensatuviaje-Backend-main/` vieja eliminada
- [ ] Carpeta `server/` vieja eliminada
- [ ] `.gitignore` actualizado

### Verificar Frontend

```bash
cd compensatuviajefront
npm start
```

Debería abrir `http://localhost:3000` sin errores.

### Verificar Backend

```bash
cd compensatuviajeback
npm run dev
```

Debería mostrar: `✅ Servidor corriendo en puerto 3001`

### Verificar Integración

1. Abrir `http://localhost:3000/login`
2. Intentar hacer login (si tienes usuario en la BD)
3. Verificar en Network Tab que llama a `http://localhost:3001/api/auth/login`

## 🐛 Problemas Comunes

### Error: "Cannot find module"

**Causa**: node_modules no instalados en la nueva carpeta

**Solución**:
```bash
cd compensatuviajefront
npm install

cd ../compensatuviajeback
npm install
```

### Error: "Port 3000 already in use"

**Causa**: La app vieja sigue corriendo

**Solución**:
1. Cerrar todas las terminales
2. Matar procesos de Node:
   ```powershell
   Get-Process node | Stop-Process -Force
   ```
3. Volver a iniciar

### Error: "Prisma Client not initialized"

**Causa**: Prisma no se ha generado después de mover los archivos

**Solución**:
```bash
cd compensatuviajeback
npx prisma generate
```

### VSCode no encuentra archivos

**Causa**: VSCode está usando la workspace vieja

**Solución**:
1. Cerrar VSCode
2. Eliminar carpetas `.vscode/` en la raíz
3. Abrir VSCode en la carpeta raíz `compensatuviajelanding/`
4. Recargar window: `Ctrl+Shift+P` → "Reload Window"

## 📚 Documentación Actualizada

Toda la documentación ha sido actualizada con las nuevas rutas:

- [README Principal](../README.md)
- [Frontend README](../compensatuviajefront/README.md)
- [Backend README](../compensatuviajeback/README.md)
- [Guía de Integración](../INTEGRACION_BACKEND.md)

## 🎯 Próximos Pasos

Después de verificar que todo funciona:

1. ✅ Eliminar manualmente las carpetas viejas (`client/`, `Compensatuviaje-Backend-main/`)
2. ✅ Hacer commit de los cambios:
   ```bash
   git add .
   git commit -m "Reorganizar estructura del proyecto: compensatuviajefront y compensatuviajeback"
   git push
   ```
3. ✅ Actualizar README de GitHub si es necesario
4. ✅ Informar al equipo sobre la nueva estructura

## 💡 Beneficios de la Nueva Estructura

1. **Claridad**: Nombres en español, fáciles de entender
2. **Organización**: Frontend y backend claramente separados
3. **Escalabilidad**: Fácil agregar más carpetas (docs/, tests/, etc.)
4. **Profesionalismo**: Estructura estándar y limpia
5. **Documentación**: Cada carpeta tiene su propio README

## ❓ Preguntas Frecuentes

### ¿Puedo renombrar las carpetas?

Sí, pero tendrás que actualizar:
- `.gitignore`
- Referencias en READMEs
- Scripts de deployment
- Variables de entorno (si las usas)

### ¿Necesito reinstalar dependencias?

No, si las carpetas se movieron correctamente, `node_modules/` ya está en cada carpeta.

Pero si encuentras problemas, es recomendable:
```bash
cd compensatuviajefront && npm install
cd ../compensatuviajeback && npm install
```

### ¿Qué pasa con Git?

Git detectará los archivos movidos automáticamente. Usa:
```bash
git status
```

Para ver los cambios. Git es inteligente y detecta movimientos de archivos.

### ¿Necesito actualizar el .gitignore?

Ya está actualizado en `.gitignore` de la raíz. Las carpetas viejas están marcadas para ser ignoradas.

---

**Última actualización**: Noviembre 2025
**Estado**: ✅ Migración completada (pendiente eliminación manual de carpetas viejas)
