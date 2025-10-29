// js/categorias.js
// Lógica compartida para CRUD de categorías (simulación en localStorage)
(function (global) {
  const KEY = 'sgii_categorias';

  const ejemplo = [
    { id_categoria: 1, nombre: 'Aceites', descripcion: 'Aceites comestibles y derivados', estado: 'ACTIVA', productos: 12, fecha_actualizacion: '2025-06-25 10:30' },
    { id_categoria: 2, nombre: 'Lácteos', descripcion: 'Leche, quesos y yogures', estado: 'ACTIVA', productos: 7, fecha_actualizacion: '2025-06-24 16:12' },
    { id_categoria: 3, nombre: 'Aseo', descripcion: 'Limpieza del hogar', estado: 'INACTIVA', productos: 0, fecha_actualizacion: '2025-06-22 09:05' },
  ];

  function nowString() {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    return d.getFullYear() + '-' + pad(d.getMonth()+1) + '-' + pad(d.getDate()) +
           ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }

  function loadCategorias() {
    const raw = localStorage.getItem(KEY);
    if (!raw) {
      localStorage.setItem(KEY, JSON.stringify(ejemplo));
      return JSON.parse(JSON.stringify(ejemplo));
    }
    try { return JSON.parse(raw); } catch (e) { localStorage.removeItem(KEY); return loadCategorias(); }
  }

  function saveCategorias(arr) {
    localStorage.setItem(KEY, JSON.stringify(arr));
  }

  function generateId(arr) {
    if (!arr || !arr.length) return 1;
    return Math.max(...arr.map(x => x.id_categoria)) + 1;
  }

  function getById(id) {
    const arr = loadCategorias();
    return arr.find(c => Number(c.id_categoria) === Number(id)) || null;
  }

  function addCategoria(data) {
    const arr = loadCategorias();
    const id = generateId(arr);
    const nuevo = {
      id_categoria: id,
      nombre: data.nombre,
      descripcion: data.descripcion || '',
      estado: data.estado || 'ACTIVA',
      productos: data.productos || 0,
      fecha_actualizacion: nowString(),
    };
    arr.push(nuevo);
    saveCategorias(arr);
    return nuevo;
  }

  function updateCategoria(id, data) {
    const arr = loadCategorias();
    const idx = arr.findIndex(c => Number(c.id_categoria) === Number(id));
    if (idx === -1) return null;
    arr[idx] = {
      ...arr[idx],
      nombre: data.nombre,
      descripcion: data.descripcion || arr[idx].descripcion,
      estado: data.estado || arr[idx].estado,
      fecha_actualizacion: nowString(),
    };
    saveCategorias(arr);
    return arr[idx];
  }

  function deleteCategoria(id) {
    let arr = loadCategorias();
    arr = arr.filter(c => Number(c.id_categoria) !== Number(id));
    saveCategorias(arr);
    return true;
  }

  // Exportar
  global.SGII_Categorias = {
    loadCategorias,
    saveCategorias,
    getById,
    addCategoria,
    updateCategoria,
    deleteCategoria,
  };

})(window);
