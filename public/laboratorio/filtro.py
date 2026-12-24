"""Ejercicio preparado con ayuda de IA. Funciona con Python 3, sin instalar paquetes.
Ejecutá: py -3 filtro.py
"""
def medir(legitimos_con_gratis):
    if type(legitimos_con_gratis) is not int or not 0 <= legitimos_con_gratis <= 80:
        raise ValueError("Elegí un número entero entre 0 y 80.")
    spam_total = 20
    spam_con_gratis = 15
    bloqueados = spam_con_gratis + legitimos_con_gratis
    precision = spam_con_gratis / bloqueados
    sensibilidad = spam_con_gratis / spam_total
    return precision, sensibilidad


if __name__ == "__main__":
    for cantidad in (0, 5, 15, 80):
        precision, sensibilidad = medir(cantidad)
        print(f"Legítimos bloqueados: {cantidad:2d} | Precisión: {precision:.1%} | Spam detectado: {sensibilidad:.1%}")
    assert medir(5) == (0.75, 0.75)
    assert medir(15) == (0.5, 0.75)
    assert medir(0) == (1.0, 0.75)
    assert medir(80) == (15 / 95, 0.75)
