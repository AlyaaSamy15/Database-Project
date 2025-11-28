// Add Vehicle Function
function addVehicle() {
    const model = document.getElementById('addModel').value;
    const plateNumber = document.getElementById('addPlateNumber').value;
    const owner = document.getElementById('addOwner').value;
    const ownerText = document.getElementById('addOwner').options[document.getElementById('addOwner').selectedIndex].text;

    // Validation
    if (!model || !plateNumber || !owner) {
        alert('Please fill in all required fields!');
        return;
    }

    // TODO: Send to backend API
    // fetch('/api/vehicles', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({ model, plateNumber, userId: owner })
    // })

    console.log('Adding vehicle:', { model, plateNumber, owner });

    // For demo: Add to table
    const tableBody = document.querySelector('#vehiclesTable tbody');
    const newId = tableBody.children.length + 1;
    
    const newRow = `
        <tr>
            <td><span class="badge bg-secondary">#${String(newId).padStart(3, '0')}</span></td>
            <td><strong>${model}</strong></td>
            <td><span class="badge bg-dark">${plateNumber}</span></td>
            <td>
                <div class="d-flex align-items-center gap-2">
                    <div class="user-avatar" style="width: 32px; height: 32px; font-size: 12px;">
                        ${ownerText.charAt(0)}
                    </div>
                    <span>${ownerText}</span>
                </div>
            </td>
            <td><span class="badge bg-success">Active</span></td>
            <td>
                <button class="btn btn-warning btn-sm" onclick="editVehicle(${newId}, '${model}', '${plateNumber}', '${ownerText}')">
                    <i class="bi bi-pencil-square"></i> Edit
                </button>
                <button class="btn btn-danger btn-sm" onclick="deleteVehicle(${newId}, '${model}')">
                    <i class="bi bi-trash"></i> Delete
                </button>
            </td>
        </tr>
    `;
    
    tableBody.insertAdjacentHTML('beforeend', newRow);

    // Close modal and reset form
    const modal = bootstrap.Modal.getInstance(document.getElementById('addVehicleModal'));
    modal.hide();
    document.getElementById('addVehicleForm').reset();

    alert('Vehicle added successfully!');
}

// Edit Vehicle Function
function editVehicle(id, model, plateNumber, owner) {
    document.getElementById('editVehicleId').value = id;
    document.getElementById('editModel').value = model;
    document.getElementById('editPlateNumber').value = plateNumber;
    
    const ownerSelect = document.getElementById('editOwner');
    for (let option of ownerSelect.options) {
        if (option.text === owner) {
            option.selected = true;
            break;
        }
    }

    const modal = new bootstrap.Modal(document.getElementById('editVehicleModal'));
    modal.show();
}

// Save Edit Vehicle Function
function saveEditVehicle() {
    const id = document.getElementById('editVehicleId').value;
    const model = document.getElementById('editModel').value;
    const plateNumber = document.getElementById('editPlateNumber').value;
    const owner = document.getElementById('editOwner').value;

    if (!model || !plateNumber || !owner) {
        alert('Please fill in all required fields!');
        return;
    }

    // TODO: Send to backend API
    // fetch(`/api/vehicles/${id}`, {
    //     method: 'PUT',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({ model, plateNumber, userId: owner })
    // })

    console.log('Updating vehicle:', { id, model, plateNumber, owner });

    const modal = bootstrap.Modal.getInstance(document.getElementById('editVehicleModal'));
    modal.hide();

    alert('Vehicle updated successfully!');
}

// Delete Vehicle Function
function deleteVehicle(id, vehicleName) {
    document.getElementById('deleteVehicleId').value = id;
    document.getElementById('deleteVehicleName').textContent = `Vehicle: ${vehicleName}`;

    const modal = new bootstrap.Modal(document.getElementById('deleteVehicleModal'));
    modal.show();
}

// Confirm Delete Function
function confirmDelete() {
    const id = document.getElementById('deleteVehicleId').value;

    // TODO: Send to backend API
    // fetch(`/api/vehicles/${id}`, {
    //     method: 'DELETE'
    // })

    console.log('Deleting vehicle ID:', id);

    const modal = bootstrap.Modal.getInstance(document.getElementById('deleteVehicleModal'));
    modal.hide();

    alert('Vehicle deleted successfully!');
}