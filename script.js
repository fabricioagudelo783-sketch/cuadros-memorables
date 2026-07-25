document.addEventListener('DOMContentLoaded', () => {
    const fileInput = document.getElementById('fileInput');
    const uploadArea = document.getElementById('uploadArea');
    const imagePreview = document.getElementById('imagePreview');
    const previewImg = document.getElementById('previewImg');
    const sizeSelect = document.querySelector('.custom-select');
    const priceDisplay = document.querySelector('.price');
    const frameOptions = document.querySelectorAll('.frame-option');

    // Prices mapping (Mockup)
    const prices = {
        '20x30 cm': '$35.000',
        '30x40 cm': '$55.000',
        '30x45 cm': '$65.000',
        '40x50 cm': '$85.000',
        '40x60 cm': '$110.000',
        '50x60 cm': '$135.000',
        '50x80 cm': '$180.000'
    };

    // Handle File Upload
    fileInput.addEventListener('change', function(e) {
        if (e.target.files && e.target.files[0]) {
            const reader = new FileReader();
            
            reader.onload = function(e) {
                previewImg.src = e.target.result;
                uploadArea.classList.add('hidden');
                imagePreview.classList.remove('hidden');
                
                // Show AI suggestions when image is uploaded
                const suggestionsBox = document.querySelector('.suggestions-box');
                if (suggestionsBox) {
                    suggestionsBox.style.display = 'block';
                }
                
                // Set default price
                if(sizeSelect.selectedIndex === 0) {
                    sizeSelect.selectedIndex = 1;
                    updatePrice();
                }
            }
            
            reader.readAsDataURL(e.target.files[0]);
        }
    });

    // Drag and Drop
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = 'var(--primary)';
        uploadArea.style.background = 'rgba(99, 102, 241, 0.05)';
    });

    uploadArea.addEventListener('dragleave', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = 'var(--panel-border)';
        uploadArea.style.background = 'rgba(0,0,0,0.2)';
    });

    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = 'var(--panel-border)';
        uploadArea.style.background = 'rgba(0,0,0,0.2)';
        
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            fileInput.files = e.dataTransfer.files;
            
            const event = new Event('change');
            fileInput.dispatchEvent(event);
        }
    });

    // Update Price based on Size
    function updatePrice() {
        const selectedSize = sizeSelect.value;
        if(prices[selectedSize]) {
            priceDisplay.textContent = prices[selectedSize] + ' COP';
            
            // Small animation
            priceDisplay.style.transform = 'scale(1.1)';
            setTimeout(() => {
                priceDisplay.style.transform = 'scale(1)';
            }, 200);
        } else {
            priceDisplay.textContent = '$0.00';
        }
    }

    sizeSelect.addEventListener('change', updatePrice);

    // Frame Selection
    frameOptions.forEach(option => {
        option.addEventListener('click', () => {
            frameOptions.forEach(opt => opt.classList.remove('selected'));
            option.classList.add('selected');
        });
    });
    
    // Tools animation mock
    const toolBtns = document.querySelectorAll('.tool-btn');
    toolBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            if(!imagePreview.classList.contains('hidden')) {
                const originalText = this.innerHTML;
                this.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Procesando...';
                this.style.pointerEvents = 'none';
                
                setTimeout(() => {
                    this.innerHTML = originalText;
                    this.style.pointerEvents = 'auto';
                    alert('¡Simulación: Herramienta de IA aplicada con éxito!');
                }, 1500);
            } else {
                alert('Sube una imagen primero para usar las herramientas de IA.');
            }
        });
    });
});
