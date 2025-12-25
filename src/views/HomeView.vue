<script setup lang="ts">
import { ref } from 'vue'
import { useCounterStore } from '@/stores/counterStore'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import FetchExample from '@/components/features/FetchExample.vue'
import FormExample from '@/components/features/FormExample.vue'
import DataTableExample from '@/components/features/DataTableExample.vue'

const counterStore = useCounterStore()

// Theme toggle
const isDark = ref(false)

function toggleTheme() {
  isDark.value = !isDark.value
  document.documentElement.classList.toggle('dark', isDark.value)
}
</script>

<template>
  <div class="container mx-auto py-10 px-4">
    <!-- Header -->
    <div class="mb-10">
      <div class="flex items-center justify-between mb-4">
        <div>
          <h1 class="text-4xl font-bold tracking-tight bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            Vue Base Template
          </h1>
          <p class="text-muted-foreground mt-2">
            Professional Vue.js starter with shadcn-vue, TanStack Query, and Zod validation
          </p>
        </div>
        <Button variant="outline" @click="toggleTheme">
          {{ isDark ? '☀️ Light' : '🌙 Dark' }}
        </Button>
      </div>

      <!-- Tech Stack Badges -->
      <div class="flex flex-wrap gap-2">
        <Badge>Vue 3</Badge>
        <Badge variant="secondary">TypeScript</Badge>
        <Badge variant="secondary">Vite</Badge>
        <Badge variant="secondary">Tailwind CSS</Badge>
        <Badge variant="secondary">shadcn-vue</Badge>
        <Badge variant="secondary">Pinia</Badge>
        <Badge variant="secondary">TanStack Query</Badge>
        <Badge variant="secondary">TanStack Table</Badge>
        <Badge variant="secondary">vee-validate</Badge>
        <Badge variant="secondary">Zod</Badge>
      </div>
    </div>

    <!-- Pinia State Management Demo -->
    <Card class="mb-8">
      <CardHeader>
        <CardTitle>State Management with Pinia</CardTitle>
        <CardDescription>
          Example counter store demonstrating reactive state, getters, and actions
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div class="flex items-center gap-4">
          <Button variant="outline" @click="counterStore.decrement">-</Button>
          <span class="text-3xl font-bold tabular-nums w-16 text-center">
            {{ counterStore.count }}
          </span>
          <Button variant="outline" @click="counterStore.increment">+</Button>
          <Button variant="secondary" @click="counterStore.reset">Reset</Button>
        </div>
        <p class="text-sm text-muted-foreground mt-4">
          Double count: {{ counterStore.doubleCount }} | {{ counterStore.greeting }}
        </p>
      </CardContent>
      <CardFooter>
        <p class="text-xs text-muted-foreground">
          Using Pinia composition API pattern with ref(), computed(), and functions
        </p>
      </CardFooter>
    </Card>

    <!-- Feature Examples Grid -->
    <div class="grid gap-8">
      <!-- API Fetching Example -->
      <FetchExample />

      <!-- DataTable Example -->
      <DataTableExample />

      <!-- Form Validation Example -->
      <FormExample />
    </div>

    <!-- Footer -->
    <footer class="mt-12 pt-8 border-t">
      <div class="flex items-center justify-between text-sm text-muted-foreground">
        <p>Vue Base Template • Built with ❤️ using shadcn-vue</p>
        <div class="flex gap-4">
          <a href="https://vuejs.org" target="_blank" class="hover:text-foreground transition-colors">Vue.js</a>
          <a href="https://www.shadcn-vue.com" target="_blank" class="hover:text-foreground transition-colors">shadcn-vue</a>
          <a href="https://tanstack.com" target="_blank" class="hover:text-foreground transition-colors">TanStack</a>
        </div>
      </div>
    </footer>
  </div>
</template>
