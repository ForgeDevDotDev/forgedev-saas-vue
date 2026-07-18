<template>
  <div class="data-table">
    <table>
      <thead>
        <tr>
          <th v-for="col in columns" :key="col.key">{{ col.label }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(row, i) in rows" :key="i">
          <td v-for="col in columns" :key="col.key">
            {{ formatCell(row[col.key], col) }}
          </td>
        </tr>
      </tbody>
    </table>
    
    <!-- BUG: Pagination controls don't work correctly
         The page number doesn't update properly -->
    <div class="pagination" v-if="showPagination">
      <button @click="$emit('prev')" :disabled="page <= 1">← Anterior</button>
      <span class="page-info">
        Página {{ page }} de {{ totalPages }}
      </span>
      <button @click="$emit('next')" :disabled="page >= totalPages">Siguiente →</button>
    </div>
    
    <div class="empty-state" v-if="rows.length === 0">
      <p>No hay datos para mostrar</p>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Column {
  key: string;
  label: string;
  format?: 'date' | 'number' | 'text';
}

const props = defineProps<{
  columns: Column[];
  rows: any[];
  showPagination?: boolean;
  page?: number;
  totalPages?: number;
  loading?: boolean;
}>();

defineEmits(['prev', 'next']);

// FIXME: Date formatting is inconsistent — sometimes ISO, sometimes localized
function formatCell(value: any, col: Column): string {
  if (!value) return '—';
  
  if (col.format === 'date') {
    // TODO: Use a proper date library (date-fns)
    const d = new Date(value);
    return d.toLocaleDateString('es-ES');
  }
  
  if (col.format === 'number') {
    return Number(value).toLocaleString('es-ES');
  }
  
  return String(value);
}
</script>

<style scoped>
.data-table {
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th, td {
  padding: 0.75rem 1rem;
  text-align: left;
  border-bottom: 1px solid #e0e0e0;
}

th {
  background: #f8f8f8;
  font-weight: 600;
  font-size: 0.85rem;
  color: #555;
}

tr:hover {
  background: #fafafa;
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  padding: 1rem 0;
}

.pagination button {
  padding: 0.5rem 1rem;
  border: 1px solid #ddd;
  background: #fff;
  border-radius: 4px;
  cursor: pointer;
}

.pagination button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.page-info {
  font-size: 0.9rem;
  color: #666;
}

.empty-state {
  text-align: center;
  padding: 2rem;
  color: #999;
}
</style>
