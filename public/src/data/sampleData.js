export const cameras = [
  { id: 'CAM-001', name: 'Main Entrance', site: 'Main Building', floor: 'Ground Floor', area: 'East Entrance', latitude: 6.9271, longitude: 79.8612, status: 'Online' },
  { id: 'CAM-002', name: 'Library Corridor', site: 'Library', floor: '1st Floor', area: 'North Corridor', latitude: 6.9277, longitude: 79.8618, status: 'Online' },
  { id: 'CAM-003', name: 'Canteen Area', site: 'Student Centre', floor: 'Ground Floor', area: 'Dining Hall', latitude: 6.9266, longitude: 79.8607, status: 'Online' },
  { id: 'CAM-004', name: 'Parking Bay', site: 'South Annex', floor: 'Ground Floor', area: 'Vehicle Bay', latitude: 6.9259, longitude: 79.8615, status: 'Offline' },
]

export const incidents = [
  { id: 'INC-2026-1048', date: '2026-11-30', time: '14:32:18', cameraId: 'CAM-001', camera: 'Main Entrance', site: 'Main Building', location: 'East Entrance', classification: 'Weaponized', alert: 'red', severity: 'Critical', status: 'Open', description: 'Weapon-like object detected near the entrance.' },
  { id: 'INC-2026-1047', date: '2026-11-30', time: '13:18:42', cameraId: 'CAM-003', camera: 'Canteen Area', site: 'Student Centre', location: 'Dining Hall', classification: 'Violence', alert: 'yellow', severity: 'Warning', status: 'Investigating', description: 'Aggressive physical activity detected.' },
  { id: 'INC-2026-1046', date: '2026-11-30', time: '11:07:09', cameraId: 'CAM-002', camera: 'Library Corridor', site: 'Library', location: 'North Corridor', classification: 'Normal', alert: 'green', severity: 'Normal', status: 'Resolved', description: 'Routine activity recorded with no threat detected.' },
  { id: 'INC-2026-1045', date: '2026-11-29', time: '22:41:33', cameraId: 'CAM-004', camera: 'Parking Bay', site: 'South Annex', location: 'Vehicle Bay', classification: 'Weaponized', alert: 'purple', severity: 'High motion', status: 'Open', description: 'Weapon-like activity detected with elevated motion intensity.' },
  { id: 'INC-2026-1044', date: '2026-11-29', time: '18:12:57', cameraId: 'CAM-001', camera: 'Main Entrance', site: 'Main Building', location: 'East Entrance', classification: 'Violence', alert: 'yellow', severity: 'Warning', status: 'Resolved', description: 'Possible violent interaction detected.' },
  { id: 'INC-2026-1043', date: '2026-11-29', time: '15:44:21', cameraId: 'CAM-002', camera: 'Library Corridor', site: 'Library', location: 'North Corridor', classification: 'Normal', alert: 'green', severity: 'Normal', status: 'Resolved', description: 'No unusual activity identified.' },
]

export const activityData = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  normal: [31, 28, 36, 33, 42, 38, 35], violence: [4, 7, 5, 9, 6, 8, 5], weaponized: [2, 1, 3, 2, 4, 2, 3]
}
