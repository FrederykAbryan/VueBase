<script setup lang="ts">
import { ref, computed } from 'vue'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import { z } from 'zod'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'

// Define Zod schema for form validation
const formSchema = z.object({
  name: z.string()
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name must be less than 50 characters'),
  email: z.string()
    .email('Please enter a valid email address'),
  password: z.string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number'),
  confirmPassword: z.string(),
  age: z.coerce.number()
    .min(18, 'You must be at least 18 years old')
    .max(120, 'Please enter a valid age'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
})

type FormValues = z.infer<typeof formSchema>

// Setup vee-validate with Zod schema
const { handleSubmit, errors, defineField, resetForm, meta } = useForm<FormValues>({
  validationSchema: toTypedSchema(formSchema),
  initialValues: {
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    age: undefined as unknown as number,
  },
})

// Define form fields
const [name, nameAttrs] = defineField('name')
const [email, emailAttrs] = defineField('email')
const [password, passwordAttrs] = defineField('password')
const [confirmPassword, confirmPasswordAttrs] = defineField('confirmPassword')
const [age, ageAttrs] = defineField('age')

// Form submission state
const isSubmitting = ref(false)
const submitSuccess = ref(false)
const submittedData = ref<FormValues | null>(null)

// Handle form submission
const onSubmit = handleSubmit(async (values) => {
  isSubmitting.value = true
  submitSuccess.value = false
  
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1000))
  
  submittedData.value = values
  submitSuccess.value = true
  isSubmitting.value = false
  
  // Reset form after successful submission
  setTimeout(() => {
    resetForm()
    submitSuccess.value = false
    submittedData.value = null
  }, 3000)
})

// Computed for error count
const errorCount = computed(() => Object.keys(errors.value).length)
</script>

<template>
  <Card>
    <CardHeader>
      <CardTitle>Form Validation with Zod</CardTitle>
      <CardDescription>
        Using vee-validate with Zod for type-safe schema validation
      </CardDescription>
    </CardHeader>
    <CardContent>
      <form @submit="onSubmit" class="space-y-4">
        <!-- Name Field -->
        <div class="space-y-2">
          <Label for="name">Full Name</Label>
          <Input
            id="name"
            v-model="name"
            v-bind="nameAttrs"
            placeholder="John Doe"
            :class="{ 'border-destructive': errors.name }"
          />
          <p v-if="errors.name" class="text-sm text-destructive">{{ errors.name }}</p>
        </div>

        <!-- Email Field -->
        <div class="space-y-2">
          <Label for="email">Email</Label>
          <Input
            id="email"
            v-model="email"
            v-bind="emailAttrs"
            type="email"
            placeholder="john@example.com"
            :class="{ 'border-destructive': errors.email }"
          />
          <p v-if="errors.email" class="text-sm text-destructive">{{ errors.email }}</p>
        </div>

        <!-- Age Field -->
        <div class="space-y-2">
          <Label for="age">Age</Label>
          <Input
            id="age"
            v-model="age"
            v-bind="ageAttrs"
            type="number"
            placeholder="25"
            :class="{ 'border-destructive': errors.age }"
          />
          <p v-if="errors.age" class="text-sm text-destructive">{{ errors.age }}</p>
        </div>

        <!-- Password Field -->
        <div class="space-y-2">
          <Label for="password">Password</Label>
          <Input
            id="password"
            v-model="password"
            v-bind="passwordAttrs"
            type="password"
            placeholder="••••••••"
            :class="{ 'border-destructive': errors.password }"
          />
          <p v-if="errors.password" class="text-sm text-destructive">{{ errors.password }}</p>
        </div>

        <!-- Confirm Password Field -->
        <div class="space-y-2">
          <Label for="confirmPassword">Confirm Password</Label>
          <Input
            id="confirmPassword"
            v-model="confirmPassword"
            v-bind="confirmPasswordAttrs"
            type="password"
            placeholder="••••••••"
            :class="{ 'border-destructive': errors.confirmPassword }"
          />
          <p v-if="errors.confirmPassword" class="text-sm text-destructive">{{ errors.confirmPassword }}</p>
        </div>

        <!-- Submit Button -->
        <div class="flex items-center gap-4">
          <Button type="submit" :disabled="isSubmitting">
            {{ isSubmitting ? 'Submitting...' : 'Submit' }}
          </Button>
          <Button type="button" variant="outline" @click="resetForm()">
            Reset
          </Button>
          <span v-if="errorCount > 0" class="text-sm text-muted-foreground">
            {{ errorCount }} validation {{ errorCount === 1 ? 'error' : 'errors' }}
          </span>
        </div>
      </form>

      <!-- Success Message -->
      <Alert v-if="submitSuccess" variant="success" class="mt-4">
        <AlertTitle>Success!</AlertTitle>
        <AlertDescription>
          Form submitted successfully for {{ submittedData?.name }} ({{ submittedData?.email }})
        </AlertDescription>
      </Alert>
    </CardContent>
    <CardFooter>
      <p class="text-xs text-muted-foreground">
        Form state: {{ meta.valid ? 'Valid' : 'Invalid' }} | 
        Touched: {{ meta.touched ? 'Yes' : 'No' }} | 
        Dirty: {{ meta.dirty ? 'Yes' : 'No' }}
      </p>
    </CardFooter>
  </Card>
</template>
