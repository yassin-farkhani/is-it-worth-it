# Is It Worth It

![reviewed with AI assistance](https://img.shields.io/badge/reviewed%20with-AI%20assistance-yellowgreen)

Una web sencilla que traduce el precio de una compra a tiempo de trabajo. Introduces lo que ganas por hora y lo que cuesta el artículo, y te dice cuánto tendrías que trabajar para pagarlo.

## Características

- **Cálculo al momento**: el resultado se actualiza mientras escribes.
- **Unidad según el resultado**: se muestra en minutos, horas, días, semanas o meses de trabajo.
- **Desglose**: muestra también el equivalente en horas, días y semanas, cuando llega al menos a una unidad.

El cálculo divide el precio entre los ingresos por hora, con jornadas de 8 horas, semanas de 5 días y meses de 4,33 semanas de media (52 / 12). La interfaz está en inglés y los importes se muestran en dólares.

## Instalación

Necesitas Python y Git.

1. Clona el repositorio:
   ```
   git clone https://github.com/yassin-farkhani/is-it-worth-it.git
   ```
2. Entra en el directorio del proyecto:
   ```
   cd is-it-worth-it
   ```
3. Instala las dependencias:
   ```
   pip install -r requirements.txt
   ```

## Uso

Arranca la aplicación:
```
python app.py
```

Abre http://127.0.0.1:5000 en el navegador. Solo es accesible desde tu propio equipo y arranca sin modo depuración.

### Desarrollo

Para trabajar con recarga automática y depurador, también solo en local:
```
flask --app app run --debug
```

## Licencia

Este proyecto está bajo la Licencia MIT. Consulta el archivo LICENSE para más detalles.
