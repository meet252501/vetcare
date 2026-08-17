import os

folders = [
    "app",
    "app/core",
    "app/db",
    "app/models",
    "app/schemas",
    "app/api",
    "app/api/v1",
    "app/services"
]

for folder in folders:
    os.makedirs(folder, exist_ok=True)
    with open(os.path.join(folder, "__init__.py"), "w") as f:
        pass

print("Folders created successfully.")
