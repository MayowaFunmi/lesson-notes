"use client"

import registerSchema from "@/schema/registerSchema"
import { zodResolver } from "@hookform/resolvers/zod"
import React, { useState } from "react"
import { useForm } from "react-hook-form"
import * as z from "zod"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form"
import {
  Lock,
  Mail,
  Phone,
  User,
  UserCircle,
  UserCog,
  UserSquare,
  UsersRound,
} from "lucide-react"
import { Input } from "../ui/input"
import { Button } from "../ui/button"
import { Progress } from "../ui/progress"
import { Select } from "@radix-ui/react-select"
import { SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select"

type RegisterData = z.infer<typeof registerSchema>

const steps = ["Account Info", "Personal Info", "Security"]

const RegisterForm = () => {
  const [step, setStep] = useState(0)

  const form = useForm<RegisterData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      username: "",
      email: "",
      firstName: "",
      lastName: "",
      middleName: "",
      phoneNumber: "",
      password: "",
      confirmPassword: "",
      roleId: "",
    },
  })

  const onSubmit = (data: RegisterData) => {
    console.log("Final data:", data)
  }

  const nextStep = () => setStep((s) => Math.min(s + 1, steps.length - 1))
  const prevStep = () => setStep((s) => Math.max(s - 1, 0))

  return (
    <div className="flex justify-center items-center min-h-screen p-4 bg-gray-100">
      <div className="w-full max-w-md border border-blue-500 bg-white rounded-2xl shadow p-6 space-y-6">
        <h2 className="text-2xl font-semibold text-center">Register</h2>

        {/* Progress bar */}
        <div>
          <Progress className="bg-blue-200 [&>div]:bg-blue-500" value={((step + 1) / steps.length) * 100} />
          <p className="text-center text-sm mt-2 text-blue-600">{steps[step]}</p>
        </div>

        <Form {...form}>
          <form
            className="space-y-5"
            onSubmit={form.handleSubmit(onSubmit)}
          >
            {/* Step 1: Account Info */}
            {step === 0 && (
              <>
                <FormField
                  control={form.control}
                  name="username"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2">
                        <User className="h-4 w-4 text-blue-500" /> <span className="text-blue-500">Username</span>
                      </FormLabel>
                      <FormControl>
                        <Input placeholder="Enter your username" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2">
                        <Mail className="h-4 w-4 text-blue-500" /> <span className="text-blue-500">Email</span>
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="Enter your email address"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="phoneNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2">
                        <Phone className="h-4 w-4 text-blue-500" /> <span className="text-blue-500">Phone Number</span>
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="tel"
                          placeholder="Enter your phone number"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </>
            )}

            {/* Step 2: Personal Info */}
            {step === 1 && (
              <>
                <FormField
                  control={form.control}
                  name="firstName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2">
                        <UsersRound className="h-4 w-4 text-blue-500" /> <span className="text-blue-500">First Name</span>
                      </FormLabel>
                      <FormControl>
                        <Input placeholder="Enter your first name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="lastName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2">
                        <UserCircle className="h-4 w-4 text-blue-500" /> <span className="text-blue-500">Last Name</span>
                      </FormLabel>
                      <FormControl>
                        <Input placeholder="Enter your last name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="middleName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2">
                        <UserSquare className="h-4 w-4 text-blue-500" /> <span className="text-blue-500">Middle Name</span>
                      </FormLabel>
                      <FormControl>
                        <Input placeholder="Enter your middle name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </>
            )}

            {/* Step 3: Security */}
            {step === 2 && (
              <>
                <FormField
                  control={form.control}
                  name="roleId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2">
                        <UserCog className="h-4 w-4 text-blue-500" /> <span className="text-blue-500">Role</span>
                      </FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a role" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Teacher">Teacher</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2">
                        <Lock className="h-4 w-4 text-blue-500" /> <span className="text-blue-500">Password</span>
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="password"
                          placeholder="Enter your password"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="confirmPassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2">
                        <Lock className="h-4 w-4 text-blue-500" /> <span className="text-blue-500">Confirm Password</span>
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="password"
                          placeholder="Confirm your password"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </>
            )}

            {/* Navigation buttons */}
            <div className="flex justify-between pt-4">
              {step > 0 && (
                <Button
                className="text-blue-500 border border-blue-500 hover:text-blue-700"
                  type="button"
                  variant="outline"
                  onClick={prevStep}
                >
                  Back
                </Button>
              )}

              {step < steps.length - 1 ? (
                <Button 
                  className="bg-blue-500 hover:bg-blue-600 text-white"
                  type="button" onClick={nextStep}>
                  Next
                </Button>
              ) : (
                <Button
                  className="bg-blue-500 hover:bg-blue-600 text-white"
                  type="submit">Submit</Button>
              )}
            </div>
          </form>
        </Form>
      </div>
    </div>
  )
}

export default RegisterForm
