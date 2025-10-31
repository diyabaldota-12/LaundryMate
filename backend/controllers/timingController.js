import TimingUpdate from "../models/TimingUpdate.js";
import User from "../models/User.js";

// Create or update timing
export const updateTiming = async (req, res) => {
  try {
    console.log("Received timing update request:", req.body);
    const { email, status, message, updatedOpeningHours, expectedOpenTime } = req.body;

    if (!email) {
      console.error("No email provided in request");
      return res.status(400).json({ message: "Email is required" });
    }

    // Find the laundry by email
    const laundry = await User.findOne({ email, role: "laundry_person" });
    console.log("Found laundry:", laundry ? laundry._id : "not found");
    
    if (!laundry) {
      return res.status(404).json({ message: "Laundry not found" });
    }

    // Create or update timing update
    const updateData = {
      status,
      message: message || '',
      updatedOpeningHours,
      expectedOpenTime,
      laundryId: laundry._id
    };

    console.log("Creating/updating timing with data:", updateData);

    const timingUpdate = await TimingUpdate.findOneAndUpdate(
      { laundryId: laundry._id },
      updateData,
      { new: true, upsert: true }
    );

    console.log("Timing update saved:", timingUpdate);
    res.status(200).json(timingUpdate);
  } catch (error) {
    console.error("Error updating timing:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get latest timing update for a laundry
export const getLatestTiming = async (req, res) => {
  try {
    const { id } = req.params;
    console.log("Fetching timing update for laundry:", id);
    
    if (!id) {
      return res.status(400).json({ message: "Laundry ID is required" });
    }

    const timingUpdate = await TimingUpdate.findOne(
      { laundryId: id },
      {},
      { sort: { 'updatedAt': -1 } }
    );

    console.log("Found timing update:", timingUpdate);

    if (!timingUpdate) {
      // Instead of 404, return default open status
      return res.json({
        status: 'open',
        message: '',
        updatedOpeningHours: '',
        laundryId: id
      });
    }

    res.json(timingUpdate);
  } catch (error) {
    console.error("Error fetching timing:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};