<script setup lang="ts">
import { useUsers } from '@/composables/useUsers'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
</script>

<template>
  <Card>
    <CardHeader>
      <CardTitle>API Fetching with TanStack Query</CardTitle>
      <CardDescription>
        Demonstrating data fetching with caching, loading states, and error handling
      </CardDescription>
    </CardHeader>
    <CardContent>
      <FetchContent />
    </CardContent>
  </Card>
</template>

<script lang="ts">
// Separate component for reactive query
import { defineComponent, h } from 'vue'

const FetchContent = defineComponent({
  setup() {
    const { data: users, isLoading, isError, error, refetch, isFetching } = useUsers()

    return () => {
      if (isLoading.value) {
        return h('div', { class: 'flex items-center justify-center py-8' }, [
          h('div', { class: 'animate-spin rounded-full h-8 w-8 border-b-2 border-primary' }),
          h('span', { class: 'ml-3 text-muted-foreground' }, 'Loading users...')
        ])
      }

      if (isError.value) {
        return h(Alert, { variant: 'destructive' }, {
          default: () => [
            h(AlertTitle, null, { default: () => 'Error' }),
            h(AlertDescription, null, { default: () => error.value?.message || 'Failed to fetch users' })
          ]
        })
      }

      const userList = users.value?.slice(0, 5) || []

      return h('div', { class: 'space-y-4' }, [
        h('div', { class: 'flex items-center gap-2 mb-4' }, [
          h(Button, { 
            onClick: () => refetch(), 
            variant: 'outline',
            disabled: isFetching.value 
          }, { 
            default: () => isFetching.value ? 'Refreshing...' : 'Refresh Data' 
          }),
          h(Badge, { variant: 'secondary' }, { 
            default: () => `${users.value?.length || 0} users loaded` 
          })
        ]),
        h('div', { class: 'grid gap-3' }, 
          userList.map((user) => 
            h('div', { 
              key: user.id, 
              class: 'flex items-center justify-between p-3 bg-muted rounded-lg' 
            }, [
              h('div', null, [
                h('p', { class: 'font-medium' }, user.name),
                h('p', { class: 'text-sm text-muted-foreground' }, user.email)
              ]),
              h('div', { class: 'flex items-center gap-2' }, [
                h(Badge, { 
                  variant: user.status === 'active' ? 'success' : 
                          user.status === 'inactive' ? 'secondary' : 'warning' 
                }, { default: () => user.status }),
                h('span', { class: 'text-xs text-muted-foreground' }, user.role)
              ])
            ])
          )
        ),
        h(Alert, { class: 'mt-4' }, {
          default: () => [
            h(AlertTitle, null, { default: () => 'TanStack Query Features' }),
            h(AlertDescription, null, { 
              default: () => 'This example uses automatic caching (5 min stale time), background refetching, and optimistic updates.' 
            })
          ]
        })
      ])
    }
  }
})

export default FetchContent
</script>
