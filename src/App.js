import { AppBar, Toolbar, Typography, Container, Grid, Card, CardContent, CardMedia, Button } from '@mui/material';

const projects = [
  {
    title: "Weather App",
    image: "https://source.unsplash.com/400x200/?weather",
    description: "A React app using OpenWeatherMap API to display the latest weather.",
    github: "https://github.com/yourusername/weather-app",
    demo: "https://weather-app-demo.vercel.app"
  },
  {
    title: "Task Manager",
    image: "https://source.unsplash.com/400x200/?tasks",
    description: "Organize your tasks with this React project using local storage.",
    github: "https://github.com/yourusername/task-manager",
    demo: "https://task-manager-demo.vercel.app"
  }
];

function App() {
  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6">Chinnesh Gundeti</Typography>
        </Toolbar>
      </AppBar>
      <Container sx={{ marginTop: 4 }}>
        <Typography variant="h3" gutterBottom>My Portfolio</Typography>

        <Typography paragraph>
          Hi! I'm a frontend developer passionate about building interactive web apps.
        </Typography>

        <Typography variant="h5" gutterBottom>Projects</Typography>
        <Grid container spacing={4}>
          {projects.map((project) => (
            <Grid item xs={12} md={6} key={project.title}>
              <Card>
                <CardMedia
                  component="img"
                  height="200"
                  image={project.image}
                  alt={project.title}
                />
                <CardContent>
                  <Typography variant="h6">{project.title}</Typography>
                  <Typography paragraph>{project.description}</Typography>
                  <Button href={project.github} target="_blank" sx={{ mr: 1 }}>
                    GitHub
                  </Button>
                  <Button href={project.demo} target="_blank" variant="contained">
                    Live Demo
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Typography variant="h5" gutterBottom sx={{ marginTop: 8 }}>Contact</Typography>
        <Typography>Email: chinneshreddy11@gmail.com</Typography>
      </Container>
    </>
  );
}

export default App;
