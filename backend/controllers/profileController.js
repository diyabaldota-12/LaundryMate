import User from "../models/User.js";

export const getLaundryProfile = async (req, res) => {
  try {
    const { id } = req.params;
    
    const profile = await User.findById(id).select('-password');
    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }

    res.json(profile);
  } catch (error) {
    console.error('Error fetching profile:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const updateLaundryProfile = async (req, res) => {
  try {
    console.log('Update profile request received');
    console.log('User ID:', req.params.id);
    console.log('Update data:', req.body);

    const { id } = req.params;
    const updates = req.body;

    // Verify user is updating their own profile
    if (req.user.id !== id) {
      return res.status(403).json({ message: 'Not authorized to update this profile' });
    }

    // List of allowed fields to update
    const allowedUpdates = [
      "shopName",
      "phone",
      "address",
      "openingHours",
      "description",
      "imageUrl",
      "name"
    ];

    // Filter updates to only allowed fields
    const filteredUpdates = Object.keys(updates)
      .filter(key => allowedUpdates.includes(key))
      .reduce((obj, key) => {
        obj[key] = updates[key];
        return obj;
      }, {});

    console.log('Filtered updates:', filteredUpdates);

    // Update the profile
    const updatedProfile = await User.findByIdAndUpdate(
      id,
      { $set: filteredUpdates },
      { new: true, select: '-password' }
    );

    if (!updatedProfile) {
      return res.status(404).json({ message: 'Profile not found' });
    }

    console.log('Profile updated successfully:', updatedProfile);
    res.json({
      message: 'Profile updated successfully',
      profile: updatedProfile
    });

  } catch (error) {
    console.error("Error updating profile:", error);
    res.status(500).json({ message: "Error updating profile", error: error.message });
  }
};