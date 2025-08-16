import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Linkedin, Mail, Award } from "lucide-react";

interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatar: string;
  expertise: string[];
  email?: string;
  linkedin?: string;
  experience: string;
}

interface TeamMemberCardProps {
  member: TeamMember;
}

export function TeamMemberCard({ member }: TeamMemberCardProps) {
  return (
    <Card className="hover:shadow-lg transition-shadow duration-300 group">
      <CardContent className="p-6 text-center">
        {/* Avatar */}
        <div className="relative mb-4">
          <Avatar className="w-24 h-24 mx-auto mb-4 ring-4 ring-white shadow-lg">
            <AvatarImage src={member.avatar} alt={member.name} />
            <AvatarFallback className="bg-ocean-blue text-white text-xl">
              {member.name.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
        </div>

        {/* Name and Role */}
        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-ocean-blue transition-colors">
          {member.name}
        </h3>
        <p className="text-ocean-blue font-semibold mb-3">{member.role}</p>

        {/* Bio */}
        <p className="text-gray-600 text-sm leading-relaxed mb-4">
          {member.bio}
        </p>

        {/* Experience Badge */}
        <div className="flex justify-center mb-4">
          <Badge variant="outline" className="text-xs border-ocean-blue text-ocean-blue">
            <Award className="h-3 w-3 mr-1" />
            {member.experience}
          </Badge>
        </div>

        {/* Expertise Tags */}
        <div className="flex flex-wrap gap-1 justify-center mb-4">
          {member.expertise.map((skill, index) => (
            <Badge key={index} variant="secondary" className="text-xs">
              {skill}
            </Badge>
          ))}
        </div>

        {/* Contact Links */}
        <div className="flex justify-center space-x-3">
          {member.email && (
            <a
              href={`mailto:${member.email}`}
              className="p-2 text-gray-400 hover:text-ocean-blue transition-colors"
              title="Email"
            >
              <Mail className="h-4 w-4" />
            </a>
          )}
          {member.linkedin && (
            <a
              href={member.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
              title="LinkedIn"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export function TeamSection() {
  const teamMembers: TeamMember[] = [
    {
      id: "1",
      name: "Dr. Arjun Nair",
      role: "Founder & CEO",
      bio: "Marine biologist turned tech entrepreneur with 15+ years in sustainable fishing practices and coastal community development.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      expertise: ["Marine Biology", "Sustainability", "Leadership"],
      email: "arjun@coastalnav.com",
      linkedin: "https://linkedin.com/in/arjun-nair",
      experience: "15+ years"
    },
    {
      id: "2",
      name: "Priya Menon",
      role: "CTO & Co-founder",
      bio: "Full-stack developer and AI specialist focused on building technology solutions for maritime industries and coastal communities.",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b1c4?auto=format&fit=crop&w=200&q=80",
      expertise: ["AI/ML", "Maritime Tech", "Software Architecture"],
      email: "priya@coastalnav.com",
      linkedin: "https://linkedin.com/in/priya-menon",
      experience: "12+ years"
    },
    {
      id: "3",
      name: "Captain Vikram Singh",
      role: "Maritime Safety Advisor",
      bio: "Former coast guard captain with extensive experience in maritime rescue operations and fishing community safety protocols.",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80",
      expertise: ["Maritime Safety", "Emergency Response", "Navigation"],
      email: "vikram@coastalnav.com",
      linkedin: "https://linkedin.com/in/vikram-singh",
      experience: "20+ years"
    },
    {
      id: "4",
      name: "Meera Krishnan",
      role: "Community Outreach Lead",
      bio: "Social worker and community organizer dedicated to empowering fishing communities through education and technology adoption.",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80",
      expertise: ["Community Development", "Training", "Cultural Bridge"],
      email: "meera@coastalnav.com",
      linkedin: "https://linkedin.com/in/meera-krishnan",
      experience: "8+ years"
    },
    {
      id: "5",
      name: "Rajesh Kumar",
      role: "Data Science Lead",
      bio: "Oceanographer and data scientist specializing in predictive analytics for marine ecosystems and fishing pattern optimization.",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      expertise: ["Data Science", "Oceanography", "Predictive Analytics"],
      email: "rajesh@coastalnav.com",
      linkedin: "https://linkedin.com/in/rajesh-kumar",
      experience: "10+ years"
    },
    {
      id: "6",
      name: "Aditi Sharma",
      role: "UX/UI Designer",
      bio: "Design strategist focused on creating intuitive interfaces for non-technical users in challenging maritime environments.",
      avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=200&q=80",
      expertise: ["UX Design", "User Research", "Accessibility"],
      email: "aditi@coastalnav.com",
      linkedin: "https://linkedin.com/in/aditi-sharma",
      experience: "7+ years"
    }
  ];

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Passionate experts combining maritime knowledge with cutting-edge technology to serve fishing communities.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {teamMembers.map((member) => (
          <TeamMemberCard key={member.id} member={member} />
        ))}
      </div>
    </div>
  );
}

export type { TeamMember };
