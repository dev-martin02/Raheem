import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const AboutSection = () => {
  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-hero mx-auto rounded-full" />
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <Card className="bg-gradient-card shadow-card border-border/50 hover:shadow-elegant transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-foreground">
                  <div className="w-3 h-3 bg-gradient-hero rounded-full" />
                  Education
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Currently pursuing a <span className="font-semibold text-primary">Information Technology degree</span> at Montclair State University, 
                  with a focus on artificial intelligence and software engineering. Expected graduation: 2029.
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-card shadow-card border-border/50 hover:shadow-elegant transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-foreground">
                  <div className="w-3 h-3 bg-accent rounded-full" />
                  Interests
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Passionate about machine learning, web development, and creating innovative solutions to complex problems. 
                  Always eager to learn new technologies and collaborate on meaningful projects.
                </p>
              </CardContent>
            </Card>
          </div>
          
          <div className="space-y-6">
            {/* <Card className="bg-gradient-card shadow-card border-border/50 hover:shadow-elegant transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-foreground">
                  <div className="w-3 h-3 bg-primary-glow rounded-full" />
                  Skills & Technologies
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  {['Python', 'JavaScript', 'React', 'Node.js', 'Machine Learning', 'Data Structures'].map((skill) => (
                    <div 
                      key={skill}
                      className="bg-secondary/30 px-3 py-2 rounded-lg text-center text-secondary-foreground font-medium hover:bg-secondary/50 transition-colors"
                    >
                      {skill}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
             */}
            <Card className="bg-gradient-hero shadow-elegant border-0 text-primary-foreground">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-white rounded-full" />
                  Looking Forward
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg leading-relaxed opacity-90">
                  Seeking opportunities to apply my skills in real-world projects and contribute to innovative tech solutions. 
                  Open to internships, collaborative projects, and networking with fellow developers.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};