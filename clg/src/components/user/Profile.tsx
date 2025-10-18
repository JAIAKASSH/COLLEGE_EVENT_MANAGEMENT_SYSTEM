import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { User, Mail, Phone, Calendar, Award } from 'lucide-react';

export function Profile() {
  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-4xl mb-2">Profile</h1>
          <p className="text-muted-foreground">Manage your account information</p>
        </div>

        <div className="grid gap-6">
          {/* Profile Header */}
          <Card className="border-border/50">
            <CardContent className="pt-6">
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <Avatar className="w-24 h-24">
                  <AvatarFallback className="bg-gradient-to-br from-primary to-secondary text-2xl">
                    JD
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 text-center sm:text-left">
                  <h2 className="mb-1">John Doe</h2>
                  <p className="text-muted-foreground mb-2">Student ID: STU123456</p>
                  <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                    <div className="flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-full text-sm">
                      <Award className="w-4 h-4 text-primary" />
                      <span>Computer Science</span>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1 bg-secondary/10 rounded-full text-sm">
                      <Calendar className="w-4 h-4 text-secondary" />
                      <span>Joined Oct 2025</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Personal Information */}
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>Update your personal details</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" defaultValue="John" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" defaultValue="Doe" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input id="email" type="email" defaultValue="john.doe@college.edu" className="pl-10" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input id="phone" type="tel" defaultValue="+1 234 567 8900" className="pl-10" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="department">Department</Label>
                  <Input id="department" defaultValue="Computer Science" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="year">Year</Label>
                  <Input id="year" defaultValue="3rd Year" />
                </div>

                <Button className="w-full sm:w-auto bg-gradient-to-r from-primary to-secondary">
                  Save Changes
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Statistics */}
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle>Your Statistics</CardTitle>
              <CardDescription>Your event participation summary</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg p-4 border border-primary/20">
                  <div className="text-2xl mb-1">12</div>
                  <div className="text-sm text-muted-foreground">Events Attended</div>
                </div>
                <div className="bg-gradient-to-br from-secondary/10 to-secondary/5 rounded-lg p-4 border border-secondary/20">
                  <div className="text-2xl mb-1">2</div>
                  <div className="text-sm text-muted-foreground">Upcoming Events</div>
                </div>
                <div className="bg-gradient-to-br from-accent/10 to-accent/5 rounded-lg p-4 border border-accent/20">
                  <div className="text-2xl mb-1">95%</div>
                  <div className="text-sm text-muted-foreground">Attendance Rate</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
