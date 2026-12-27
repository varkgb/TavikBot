# Colores para los scripts: verde = bien, amarillo = importante, rojo = peligro.
echo() {
    local t="$*" c=""
    [[ -z "$t" ]] && return 0
    case "$t" in
        ERROR*|*"ERROR de"*)                          c='1;31' ;;
        AVISO*|Aviso*|ADVERTENCIA*|*CONFLICTOS*|Reemplazado*|No\ elimines*|Se\ interrumpi*|*cancelad*|*sobrescrib*) c='1;33' ;;
        *correctos*|*correctamente*|*actualizado*|*LISTA*|Conservado*|*activado*) c='1;32' ;;
        ===*)                                         c='35' ;;
        \[*/*\]*|*TAVIK*|*CAMBIOS*|*RESUMEN*)         c='1;36' ;;
    esac
    if [[ -n "$c" && -t 1 ]]; then
        printf '\033[%sm%s\033[0m\n' "$c" "$t"
    else
        printf '%s\n' "$t"
    fi
}
