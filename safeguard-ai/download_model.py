from roboflow import Roboflow

rf = Roboflow(api_key="f0barwzyUQj6rQOo623v")
project = rf.workspace("roboflow-universe-projects").project("construction-site-safety")
version = project.version(28)
dataset = version.download("yolov8")

print("Done! Your model weights are in the downloaded folder.")
print("Look for a file called best.pt")