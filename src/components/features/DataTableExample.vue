<script setup lang="ts">
import { ref, computed, h } from 'vue'
import {
  useVueTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  FlexRender,
  type ColumnDef,
  type SortingState,
  type ColumnFiltersState,
} from '@tanstack/vue-table'
import { useUsers } from '@/composables/useUsers'
import type { User } from '@/types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Label } from '@/components/ui/label'
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Select } from '@/components/ui/select'

// Fetch users data
const { data: users, isLoading } = useUsers()

// Table state
const sorting = ref<SortingState>([])
const columnFilters = ref<ColumnFiltersState>([])
const globalFilter = ref('')

// Edit modal state
const isEditModalOpen = ref(false)
const editingUser = ref<User | null>(null)
const editForm = ref({
  name: '',
  email: '',
  role: '',
  status: '' as 'active' | 'inactive' | 'pending'
})

// Column definitions
const columns: ColumnDef<User>[] = [
  {
    accessorKey: 'id',
    header: 'ID',
    cell: ({ row }) => h('span', { class: 'font-mono text-xs' }, `#${row.getValue('id')}`),
    size: 60,
  },
  {
    accessorKey: 'name',
    header: ({ column }) => {
      return h(Button, {
        variant: 'ghost',
        class: '-ml-4',
        onClick: () => column.toggleSorting(column.getIsSorted() === 'asc'),
      }, () => [
        'Name',
        h('span', { class: 'ml-2' }, column.getIsSorted() === 'asc' ? '↑' : column.getIsSorted() === 'desc' ? '↓' : '↕')
      ])
    },
    cell: ({ row }) => h('div', { class: 'font-medium' }, row.getValue('name')),
  },
  {
    accessorKey: 'email',
    header: ({ column }) => {
      return h(Button, {
        variant: 'ghost',
        class: '-ml-4',
        onClick: () => column.toggleSorting(column.getIsSorted() === 'asc'),
      }, () => [
        'Email',
        h('span', { class: 'ml-2' }, column.getIsSorted() === 'asc' ? '↑' : column.getIsSorted() === 'desc' ? '↓' : '↕')
      ])
    },
    cell: ({ row }) => h('span', { class: 'text-muted-foreground' }, row.getValue('email')),
  },
  {
    accessorKey: 'role',
    header: 'Role',
    cell: ({ row }) => h('span', { class: 'text-sm' }, row.getValue('role')),
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => {
      const status = row.getValue('status') as string
      const variant = status === 'active' ? 'success' : status === 'inactive' ? 'secondary' : 'warning'
      return h(Badge, { variant }, () => status)
    },
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id))
    },
  },
  {
    id: 'actions',
    header: 'Actions',
    cell: ({ row }) => {
      return h('div', { class: 'flex gap-2' }, [
        h(Button, { variant: 'ghost', size: 'sm', onClick: () => handleEdit(row.original) }, () => 'Edit'),
        h(Button, { variant: 'ghost', size: 'sm', class: 'text-destructive', onClick: () => handleDelete(row.original) }, () => 'Delete'),
      ])
    },
  },
]

// Create table instance
const tableData = computed(() => users.value || [])

const table = useVueTable({
  get data() { return tableData.value },
  columns,
  getCoreRowModel: getCoreRowModel(),
  getSortedRowModel: getSortedRowModel(),
  getFilteredRowModel: getFilteredRowModel(),
  getPaginationRowModel: getPaginationRowModel(),
  state: {
    get sorting() { return sorting.value },
    get columnFilters() { return columnFilters.value },
    get globalFilter() { return globalFilter.value },
  },
  onSortingChange: (updater) => {
    sorting.value = typeof updater === 'function' ? updater(sorting.value) : updater
  },
  onColumnFiltersChange: (updater) => {
    columnFilters.value = typeof updater === 'function' ? updater(columnFilters.value) : updater
  },
  onGlobalFilterChange: (updater) => {
    globalFilter.value = typeof updater === 'function' ? updater(globalFilter.value) : updater
  },
  initialState: {
    pagination: {
      pageSize: 5,
    },
  },
})

// Action handlers
function handleEdit(user: User) {
  editingUser.value = user
  editForm.value = {
    name: user.name,
    email: user.email,
    role: user.role,
    status: user.status
  }
  isEditModalOpen.value = true
}

function handleDelete(user: User) {
  alert(`Delete user: ${user.name}`)
}

function handleSaveEdit() {
  if (editingUser.value) {
    // In a real app, you would call an API here to update the user
    console.log('Saving user:', {
      id: editingUser.value.id,
      ...editForm.value
    })
    // Show success feedback
    alert(`User "${editForm.value.name}" updated successfully!`)
  }
  closeEditModal()
}

function closeEditModal() {
  isEditModalOpen.value = false
  editingUser.value = null
}

function updateStatus(value: string) {
  editForm.value.status = value as 'active' | 'inactive' | 'pending'
}
</script>

<template>
  <Card>
    <CardHeader>
      <CardTitle>DataTable with TanStack Table</CardTitle>
      <CardDescription>
        Full-featured data table with sorting, filtering, and pagination
      </CardDescription>
    </CardHeader>
    <CardContent>
      <!-- Loading State -->
      <div v-if="isLoading" class="flex items-center justify-center py-8">
        <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        <span class="ml-3 text-muted-foreground">Loading data...</span>
      </div>

      <!-- Table Content -->
      <div v-else class="space-y-4">
        <!-- Search -->
        <div class="flex items-center gap-4">
          <Input
            v-model="globalFilter"
            placeholder="Search all columns..."
            class="max-w-sm"
          />
          <div class="flex gap-2">
            <Button 
              variant="outline" 
              size="sm"
              :class="{ 'bg-accent': columnFilters.some(f => f.id === 'status' && (f.value as string[])?.includes('active')) }"
              @click="table.getColumn('status')?.setFilterValue(['active'])"
            >
              Active Only
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              @click="table.resetColumnFilters()"
            >
              Clear Filters
            </Button>
          </div>
        </div>

        <!-- Table -->
        <div class="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow v-for="headerGroup in table.getHeaderGroups()" :key="headerGroup.id">
                <TableHead v-for="header in headerGroup.headers" :key="header.id">
                  <FlexRender
                    v-if="!header.isPlaceholder"
                    :render="header.column.columnDef.header"
                    :props="header.getContext()"
                  />
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <template v-if="table.getRowModel().rows?.length">
                <TableRow
                  v-for="row in table.getRowModel().rows"
                  :key="row.id"
                  :data-state="row.getIsSelected() ? 'selected' : undefined"
                >
                  <TableCell v-for="cell in row.getVisibleCells()" :key="cell.id">
                    <FlexRender
                      :render="cell.column.columnDef.cell"
                      :props="cell.getContext()"
                    />
                  </TableCell>
                </TableRow>
              </template>
              <template v-else>
                <TableRow>
                  <TableCell :colspan="columns.length" class="h-24 text-center">
                    No results.
                  </TableCell>
                </TableRow>
              </template>
            </TableBody>
          </Table>
        </div>

        <!-- Pagination -->
        <div class="flex items-center justify-between">
          <p class="text-sm text-muted-foreground">
            Showing {{ table.getState().pagination.pageIndex * table.getState().pagination.pageSize + 1 }} 
            to {{ Math.min((table.getState().pagination.pageIndex + 1) * table.getState().pagination.pageSize, table.getFilteredRowModel().rows.length) }} 
            of {{ table.getFilteredRowModel().rows.length }} results
          </p>
          <div class="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              :disabled="!table.getCanPreviousPage()"
              @click="table.previousPage()"
            >
              Previous
            </Button>
            <span class="text-sm text-muted-foreground">
              Page {{ table.getState().pagination.pageIndex + 1 }} of {{ table.getPageCount() }}
            </span>
            <Button
              variant="outline"
              size="sm"
              :disabled="!table.getCanNextPage()"
              @click="table.nextPage()"
            >
              Next
            </Button>
          </div>
        </div>
      </div>
    </CardContent>
  </Card>

  <!-- Edit User Modal -->
  <Dialog :open="isEditModalOpen" @update:open="(open) => !open && closeEditModal()">
    <DialogContent class="sm:max-w-[425px]">
      <DialogHeader>
        <DialogTitle>Edit User</DialogTitle>
        <DialogDescription>
          Make changes to the user information. Click save when you're done.
        </DialogDescription>
      </DialogHeader>
      <div class="grid gap-4 py-4">
        <div class="grid grid-cols-4 items-center gap-4">
          <Label for="edit-name" class="text-right">Name</Label>
          <Input
            id="edit-name"
            v-model="editForm.name"
            class="col-span-3"
            placeholder="Enter name"
          />
        </div>
        <div class="grid grid-cols-4 items-center gap-4">
          <Label for="edit-email" class="text-right">Email</Label>
          <Input
            id="edit-email"
            v-model="editForm.email"
            type="email"
            class="col-span-3"
            placeholder="Enter email"
          />
        </div>
        <div class="grid grid-cols-4 items-center gap-4">
          <Label for="edit-role" class="text-right">Role</Label>
          <Input
            id="edit-role"
            v-model="editForm.role"
            class="col-span-3"
            placeholder="Enter role"
          />
        </div>
        <div class="grid grid-cols-4 items-center gap-4">
          <Label for="edit-status" class="text-right">Status</Label>
          <Select 
            id="edit-status"
            :model-value="editForm.status" 
            class="col-span-3"
            @update:model-value="updateStatus"
          >
            <option value="" disabled>Select status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="pending">Pending</option>
          </Select>
        </div>
      </div>
      <DialogFooter>
        <Button variant="outline" @click="closeEditModal">Cancel</Button>
        <Button @click="handleSaveEdit">Save Changes</Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>
