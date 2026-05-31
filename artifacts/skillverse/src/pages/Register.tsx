import { useState } from "react";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion } from "framer-motion";
import { Rocket, CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const formSchema = z.object({
  fullName: z.string().min(2, { message: "Full name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  whatsapp: z.string().min(10, { message: "Please enter a valid WhatsApp number." }),
  address: z.string().min(5, { message: "Please enter your complete address." }),
  course: z.string().min(1, { message: "Please select a course." }),
});

const COURSES = [
  { id: "web-development", name: "Web Development" },
  { id: "gen-ai", name: "Generative AI" },
  { id: "python", name: "Python Programming" },
  { id: "java", name: "Java Development" },
  { id: "devops", name: "DevOps" },
  { id: "application-support", name: "Application Support" },
  { id: "image-generation", name: "AI Image Generation" },
  { id: "digital-marketing", name: "Digital Marketing & SEO" },
];

export default function Register() {
  const [, setLocation] = useLocation();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      whatsapp: "",
      address: "",
      course: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      // Find the course name
      const selectedCourse = COURSES.find(c => c.id === values.course)?.name || values.course;
      setLocation(`/contribution?course=${encodeURIComponent(selectedCourse)}`);
    }, 1500);
  }

  return (
    <div className="min-h-screen bg-[#050a15] py-24 px-4 flex items-center justify-center relative overflow-hidden animated-gradient-bg">
      <div className="absolute inset-0 bg-[url('https://transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
      <div className="absolute inset-0 bg-black/40"></div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-2xl"
      >
        <Card className="glass-panel border-primary/30 shadow-[0_0_50px_rgba(0,212,255,0.15)] bg-black/40 backdrop-blur-xl">
          <CardHeader className="text-center pb-8 border-b border-white/10">
            <div className="mx-auto w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mb-4 text-primary">
              <Rocket className="w-8 h-8" />
            </div>
            <CardTitle className="text-3xl font-bold text-white mb-2">Join SkillVerse</CardTitle>
            <CardDescription className="text-gray-400 text-lg">
              Register for our free internship programs and kickstart your career.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-8">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="fullName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-300">Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="John Doe" {...field} className="bg-white/5 border-white/10 text-white focus:border-primary transition-colors" />
                        </FormControl>
                        <FormMessage className="text-red-400" />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-300">Email Address</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="john@example.com" {...field} className="bg-white/5 border-white/10 text-white focus:border-primary transition-colors" />
                        </FormControl>
                        <FormMessage className="text-red-400" />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="whatsapp"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-300">WhatsApp Number</FormLabel>
                        <FormControl>
                          <Input placeholder="+91 9876543210" {...field} className="bg-white/5 border-white/10 text-white focus:border-primary transition-colors" />
                        </FormControl>
                        <FormMessage className="text-red-400" />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="course"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-300">Select Course</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="bg-white/5 border-white/10 text-white focus:ring-primary">
                              <SelectValue placeholder="Select a course to join" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent className="bg-[#0a1128] border-white/10 text-white">
                            {COURSES.map(c => (
                              <SelectItem key={c.id} value={c.id} className="hover:bg-primary/20 focus:bg-primary/20 cursor-pointer">
                                {c.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage className="text-red-400" />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="address"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-300">Complete Address</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Your full address..." 
                          className="resize-none bg-white/5 border-white/10 text-white focus:border-primary transition-colors h-24" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage className="text-red-400" />
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  className="w-full h-12 text-lg font-semibold bg-primary text-black hover:bg-primary/90 glow-hover rounded-lg transition-all"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                      Processing...
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      Proceed to Next Step <CheckCircle2 className="w-5 h-5" />
                    </div>
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
