@echo off
cd /d "%~dp0\src"

echo Compiling WASM with emcc...

emcc gen1.c tinyexpr.c cie.c tool.c -O2 -o gen1.js ^
  -sSINGLE_FILE=1 ^
  -sEXPORTED_FUNCTIONS=_genFastScreenBoard,_exprFastScreenBoard,_getPointWave,_getPointInstense,_getPointReceiveVars,_exprFastScreenBoardUni,_genFastScreenBoardUni ^
  -sEXPORTED_RUNTIME_METHODS=ccall,cwrap ^
  -sENVIRONMENT=web ^
  -sEXPORT_NAME=WASMGEN1 ^
  -sMODULARIZE=1 ^
  -sEXPORT_ES6=1 ^
  -sALLOW_MEMORY_GROWTH=1

if %ERRORLEVEL% NEQ 0 (
  echo WASM compilation FAILED!
  exit /b 1
)

echo Copying gen1.js to src/wasm/gen1.wasm.js...
copy /Y gen1.js "..\..\src\wasm\gen1.wasm.js" >nul

echo WASM build complete.
