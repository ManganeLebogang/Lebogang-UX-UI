import { motion } from 'motion/react';
import { ExternalLink, Camera, Palette, FileText, Smartphone } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import focalExchangeImage from 'figma:asset/bde695322e479f53e549e5e22a8d557175c89991.png';
import nunuMenuImage from 'figma:asset/3ca433f467b222b1e2a5f157d3d4fd4eb21b0a5b.png';

const featuredProject = {
  title: 'Vintage Lens Swap – Focal Exchange',
  type: 'Mobile App Design',
  timeline: '8 weeks',
  role: 'Lead UI/UX Designer',
  platform: 'iOS & Android',
  image: focalExchangeImage,
  overview: 'A peer-to-peer marketplace connecting photography enthusiasts to swap, trade, and sell vintage cameras and lenses.',
  objective: 'Create an intuitive platform that makes camera trading simple, trustworthy, and community-driven.',
  designGoals: [
    'Build trust through transparent user profiles and verified listings',
    'Simplify the swap/trade process with clear workflows',
    'Foster community through forums and photography tips',
  ],
  features: [
    'Browse & Search vintage gear with advanced filters',
    'Direct Messaging for secure negotiations',
    'Swap Proposals with counteroffer functionality',
    'Community Forums for photography enthusiasts',
    'User Ratings & Reviews for trust building',
  ],
  colors: ['#8B7355', '#D4C5B9', '#2C3E50', '#FFFFFF'],
  typography: 'Playfair Display (headings) • Inter (body)',
  style: 'Vintage-inspired with modern, clean interface',
  tags: ['UI/UX Design', 'Mobile App', 'User Research', 'Prototyping'],
};

const otherProjects = [
  {
    title: 'Nunu\'s Cafe Menu Design',
    category: 'Print Design',
    description: 'Vibrant and appetizing menu design for a modern cafe featuring kota and chips',
    image: nunuMenuImage,
    icon: FileText,
    tags: ['Print Design', 'Typography', 'Food & Beverage'],
  },
  {
    title: 'Brand Identity System',
    category: 'Branding',
    description: 'Complete visual identity for a modern tech startup',
    image: 'https://images.unsplash.com/photo-1616205255812-c07c8102cc02?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmFuZCUyMGlkZW50aXR5JTIwZGVzaWduJTIwbW9ja3VwfGVufDF8fHx8MTc2MzAzNDI1Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    icon: Palette,
    tags: ['Logo Design', 'Brand Guidelines', 'Visual Identity'],
  },
  {
    title: 'E-Commerce Platform',
    category: 'Web Design',
    description: 'User-friendly shopping experience with intuitive navigation',
    image: 'https://images.unsplash.com/photo-1761448914253-ace71c92d2ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhYnN0cmFjdCUyMGJsdWUlMjBkZXNpZ258ZW58MXx8fHwxNzYzMDM0MjU2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    icon: Smartphone,
    tags: ['Web Design', 'UI/UX', 'E-Commerce'],
  },
];

export function Portfolio() {
  return (
    <section id="portfolio" className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-primary uppercase tracking-wider">My Work</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl mt-4 mb-6">Portfolio</h2>
          <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
            A showcase of design projects that blend creativity with purpose
          </p>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full mt-6" />
        </motion.div>

        {/* Featured Project */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <div className="bg-card rounded-3xl overflow-hidden shadow-2xl border border-border/50">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
              {/* Image */}
              <div className="relative h-96 lg:h-auto">
                <img
                  src={featuredProject.image}
                  alt={featuredProject.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-6 left-6">
                  <Badge className="bg-primary/90 backdrop-blur-sm text-primary-foreground">
                    Featured Project
                  </Badge>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 lg:p-12 space-y-6">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Camera className="w-5 h-5 text-primary" />
                    <span className="text-primary">{featuredProject.type}</span>
                  </div>
                  <h3 className="text-3xl md:text-4xl mb-4">{featuredProject.title}</h3>
                  <div className="flex flex-wrap gap-4 text-sm text-foreground/70 mb-4">
                    <span>Timeline: {featuredProject.timeline}</span>
                    <span>•</span>
                    <span>Role: {featuredProject.role}</span>
                    <span>•</span>
                    <span>Platform: {featuredProject.platform}</span>
                  </div>
                </div>

                <p className="text-foreground/80 leading-relaxed">{featuredProject.overview}</p>

                <div>
                  <h4 className="text-lg mb-2">Objective</h4>
                  <p className="text-foreground/70">{featuredProject.objective}</p>
                </div>

                <div>
                  <h4 className="text-lg mb-3">Key Features</h4>
                  <ul className="space-y-2">
                    {featuredProject.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-2 text-foreground/70">
                        <span className="text-primary mt-1">•</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-lg mb-3">Visual Identity</h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-foreground/70">Colors:</span>
                      <div className="flex gap-2">
                        {featuredProject.colors.map((color, index) => (
                          <div
                            key={index}
                            className="w-8 h-8 rounded-full border border-border/50 shadow-sm"
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-foreground/70">
                      <span className="text-foreground">Typography:</span> {featuredProject.typography}
                    </p>
                    <p className="text-sm text-foreground/70">
                      <span className="text-foreground">Style:</span> {featuredProject.style}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-4">
                  {featuredProject.tags.map((tag, index) => (
                    <Badge key={index} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Other Projects */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-3xl md:text-4xl text-center mb-12">More Projects</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {otherProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -10 }}
                className="group bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-border/50 hover:border-primary/50"
              >
                <div className="relative h-64 overflow-hidden">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                    <Button variant="secondary" size="sm" className="gap-2">
                      <ExternalLink className="w-4 h-4" />
                      View Details
                    </Button>
                  </div>
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-2 text-primary">
                    <project.icon className="w-5 h-5" />
                    <span className="text-sm">{project.category}</span>
                  </div>
                  <h4 className="text-xl">{project.title}</h4>
                  <p className="text-foreground/70">{project.description}</p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tags.map((tag, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}