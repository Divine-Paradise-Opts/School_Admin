import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Container, Grid, Card, CardMedia, CardContent, Typography, CircularProgress, Modal, Box, IconButton, TextField, InputAdornment, MenuItem } from '@mui/material';

const API_URL = 'https://school-backend-2-qiyf.onrender.com/api/students';

function StudentsList() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [classFilter, setClassFilter] = useState("");

  useEffect(() => {
    axios.get(API_URL)
      .then(response => {
        setStudents(response.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <Container sx={{ textAlign: 'center', mt: 8 }}>
        <CircularProgress />
        <Typography variant="h6" sx={{ mt: 2 }}>Loading students...</Typography>
      </Container>
    );
  }

  // Get unique class list for filter dropdown
  const classList = Array.from(new Set(students.map(s => s.class))).filter(Boolean);

  // Filter students by search and class
  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(search.toLowerCase());
    const matchesClass = classFilter ? student.class === classFilter : true;
    return matchesSearch && matchesClass;
  });

  return (
    <Container sx={{ py: 3 }} maxWidth="md">
      <Typography variant="h4" gutterBottom align="center">Student Directory</Typography>
      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2, mb: 3, alignItems: 'center', justifyContent: 'center' }}>
        <TextField
          variant="outlined"
          size="small"
          placeholder="Search by name"
          value={search}
          onChange={e => setSearch(e.target.value)}
          // No icon to avoid import error
          sx={{ minWidth: 200, flex: 1 }}
        />
        <TextField
          select
          label="Class"
          value={classFilter}
          onChange={e => setClassFilter(e.target.value)}
          size="small"
          sx={{ minWidth: 120 }}
        >
          <MenuItem value="">All</MenuItem>
          {classList.map(cls => (
            <MenuItem key={cls} value={cls}>{cls}</MenuItem>
          ))}
        </TextField>
      </Box>
      <Grid container spacing={2}>
        {filteredStudents.map(student => (
          <Grid item key={student.id || student._id} xs={12} sm={6} md={4} lg={3}>
            <Card
              sx={{ borderRadius: 3, boxShadow: 3, transition: '0.3s', '&:hover': { boxShadow: 6 }, cursor: 'pointer', height: '100%', display: 'flex', flexDirection: 'column' }}
              onClick={() => { setSelectedStudent(student); setModalOpen(true); }}
            >
              <CardMedia
                component="img"
                height="180"
                image={student.profilePic ? `https://school-backend-2-qiyf.onrender.com${student.profilePic}` : 'https://via.placeholder.com/220x220?text=No+Image'}
                alt={student.name}
                sx={{ objectFit: 'cover' }}
              />
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography variant="h6" align="center">{student.name}</Typography>
                <Typography variant="body2" color="text.secondary" align="center">Class: {student.class}</Typography>
                <Typography variant="body2" color="text.secondary" align="center">Email: {student.email}</Typography>
                <Typography variant="body2" color="text.secondary" align="center">Address: {student.address}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
        {filteredStudents.length === 0 && (
          <Grid item xs={12}>
            <Typography align="center" color="text.secondary">No students found.</Typography>
          </Grid>
        )}
      </Grid>

      {/* Student Detail Modal */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)}>
        <Box sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          bgcolor: 'background.paper',
          boxShadow: 24,
          borderRadius: 3,
          p: 2,
          minWidth: 280,
          maxWidth: 360,
          outline: 'none',
        }}>
          <IconButton onClick={() => setModalOpen(false)} sx={{ position: 'absolute', right: 8, top: 8 }}>
            <span style={{fontWeight: 'bold', fontSize: 20}}>×</span>
          </IconButton>
          {selectedStudent && (
            <>
              <CardMedia
                component="img"
                height="180"
                image={selectedStudent.profilePic ? `https://school-backend-2-qiyf.onrender.com${selectedStudent.profilePic}` : 'https://via.placeholder.com/220x220?text=No+Image'}
                alt={selectedStudent.name}
                sx={{ objectFit: 'cover', borderRadius: 2, mb: 2 }}
              />
              <Typography variant="h5" align="center" gutterBottom>{selectedStudent.name}</Typography>
              {Object.entries(selectedStudent).map(([key, value]) => {
                if (key === 'profilePic' || key === '_id' || key === '__v') return null;
                return (
                  <Typography variant="body1" gutterBottom key={key}>
                    <b>{key.charAt(0).toUpperCase() + key.slice(1)}:</b> {value}
                  </Typography>
                );
              })}
            </>
          )}
        </Box>
      </Modal>
    </Container>
  );
}

export default StudentsList;
