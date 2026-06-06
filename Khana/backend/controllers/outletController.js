import Outlet from '../models/Outlet.js';

// @desc    Get all campus outlets
// @route   GET /api/outlets
// @access  Public
export const getOutlets = async (req, res) => {
  try {
    const outlets = await Outlet.find({});
    res.json({ success: true, data: outlets });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get outlet by slug id
// @route   GET /api/outlets/:outletId
// @access  Public
export const getOutletById = async (req, res) => {
  try {
    const outlet = await Outlet.findOne({ id: req.params.outletId });
    if (outlet) {
      res.json({ success: true, data: outlet });
    } else {
      res.status(404).json({ success: false, message: 'Outlet not found' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update outlet crowd occupancy (invoked by YOLOv8 detector)
// @route   POST /api/outlets/:outletId/crowd
// @access  Public (Optionally secure with api token if required, keeping simple for demo)
export const updateCrowdLevel = async (req, res) => {
  const { occupancy } = req.body;

  if (occupancy === undefined || occupancy < 0) {
    return res.status(400).json({ success: false, message: 'Please provide valid occupancy number' });
  }

  try {
    const outlet = await Outlet.findOne({ id: req.params.outletId });

    if (!outlet) {
      return res.status(404).json({ success: false, message: 'Outlet not found' });
    }

    outlet.occupancy = occupancy;
    await outlet.save(); // pre-save Hook automatically recalculates status

    // Broadcast crowd update to all connected socket.io clients in real-time
    if (req.io) {
      req.io.emit('crowd-update', {
        outletId: outlet.id,
        occupancy: outlet.occupancy,
        status: outlet.status,
      });
      console.log(`[Socket] Broadcasted crowd-update for ${outlet.id}: ${occupancy} pax, status: ${outlet.status}`);
    }

    res.json({
      success: true,
      message: 'Occupancy updated successfully',
      data: {
        outletId: outlet.id,
        occupancy: outlet.occupancy,
        status: outlet.status,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
