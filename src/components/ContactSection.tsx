import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const ContactSection = () => {
  return (
    <section className="py-20 px-4 bg-secondary/30">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
          Let's Connect
        </h2>
        <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
          I'm always interested in discussing new opportunities, projects, or just connecting with fellow developers.
        </p>
        
        <Card className="bg-gradient-card shadow-elegant border-border/50 max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle className="text-2xl text-foreground">Get In Touch</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <p className="font-medium text-foreground">Email</p>
                <p className="text-muted-foreground">willisr2@montclair.edu</p>
              </div>
              <div className="space-y-2">
                <p className="font-medium text-foreground">Location</p>
                <p className="text-muted-foreground">Paterson, NJ</p>
              </div>
            </div>
            
          </CardContent>
        </Card>
      </div>
    </section>
  );
};