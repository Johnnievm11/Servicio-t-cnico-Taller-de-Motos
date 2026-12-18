# Servicio Técnico de Motos — Oriente Antioqueño

Aplicación web estática para un servicio técnico de motos. Permite consultar servicios y precios, buscar repuestos disponibles y simular el agendamiento de citas desde una interfaz adaptable a dispositivos móviles y computadores.

> **Nota:** este es un proyecto de práctica. La información de contacto, los precios, la disponibilidad de repuestos y las citas son ficticios.

## Funcionalidades

- Consulta de servicios y costos estimados:
  - Mantenimiento preventivo por garantía.
  - Soporte general y diagnóstico.
- Formulario para agendar citas con validación de:
  - Nombre y teléfono.
  - Placa, marca, referencia y modelo de la moto.
  - Tipo de servicio.
  - Fecha actual o futura.
- Prevención de citas duplicadas para la misma placa y fecha.
- Visualización de citas agendadas durante la sesión.
- Cancelación de citas.
- Cálculo del costo estimado según el servicio elegido.
- Buscador de repuestos por nombre.
- Indicadores de disponibilidad: disponible, pocas unidades y agotado.
- Diseño responsive y elementos básicos de accesibilidad, como etiquetas asociadas a los campos y mensajes de error.

## Tecnologías utilizadas

- HTML5.
- CSS3.
- JavaScript vanilla, sin frameworks ni dependencias externas.
- Google Fonts: Barlow y Barlow Condensed.

## Estructura del proyecto

```text
.
├── index.html                       # Estructura y contenido de la aplicación
├── styles.css                       # Estilos, diseño responsive y componentes visuales
├── app.js                           # Lógica de repuestos, citas y validaciones
├── imagenes/
│   └── logo-servicio-tecnico.jpg    # Logo de la aplicación
└── README.md
```

## Cómo ejecutar el proyecto

No es necesario instalar paquetes ni configurar un servidor backend.

### Opción 1: abrir directamente

Abre el archivo `index.html` en un navegador web.

### Opción 2: usar un servidor local

Desde la carpeta raíz del proyecto, ejecuta uno de los siguientes comandos:

```bash
# Con Python
python -m http.server 8000
```

Después visita [http://localhost:8000](http://localhost:8000) en el navegador.

También puedes utilizar la extensión **Live Server** de Visual Studio Code.

## Uso de la aplicación

1. Revisa los servicios y sus costos.
2. Completa el formulario de **Agendar una cita**.
3. Selecciona el servicio y una fecha válida.
4. Presiona **Agendar cita** para agregar la cita a la lista.
5. Usa **Cancelar cita** si deseas retirarla durante la sesión.
6. En la sección **Repuestos**, escribe el nombre de un producto para filtrar los resultados.

## Consideraciones técnicas

- Las citas no se envían a un taller real.
- La información se almacena en arreglos de JavaScript y se pierde al recargar la página.
- No existe una base de datos ni un servicio backend.
- Los precios y datos de contacto son únicamente demostrativos.
- El formulario utiliza datos ficticios para teléfono y demás información personal.

## Posibles mejoras futuras

- Persistir las citas en `localStorage` o en una base de datos.
- Conectar el formulario con una API o servicio backend.
- Implementar autenticación para administradores y clientes.
- Permitir seleccionar horarios disponibles.
- Agregar un panel para administrar repuestos, precios y disponibilidad.
- Publicar la aplicación en un servicio de hosting.

## Licencia

Este proyecto es de práctica y puede modificarse libremente para fines educativos.
## Ver el sitio publicado
https://johnnievm11.github.io/Servicio-t-cnico-Taller-de-Motos/