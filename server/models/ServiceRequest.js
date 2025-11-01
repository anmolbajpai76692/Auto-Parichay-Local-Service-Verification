app.post("/api/verify", async (req, res) => {
  const { aadhar, serviceName, address, description } = req.body;
  try {
    const newRequest = new ServiceRequest({ aadhar, serviceName, address, description });
    await newRequest.save();
    res.status(200).json({ message: "Request submitted!" });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});
