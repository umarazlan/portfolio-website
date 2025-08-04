const form = document.getElementById('recommendation-form');
                const popup = document.getElementById('popup');
              
                form.addEventListener('submit', function(e) {
                  e.preventDefault();
                  const name = document.getElementById('name').value.trim();
                  const message = document.getElementById('message').value.trim();
              
                  if (message !== "") {
                    const container = document.createElement('div');
                    container.style.background = 'white';
                    container.style.border = '1px solid #ccc';
                    container.style.borderRadius = '10px';
                    container.style.padding = '15px';
                    container.style.width = '300px';
                    container.style.margin = '10px auto';
                    container.innerHTML = `<p style="font-style: italic;">"${message}"</p>`;
              
                    // Insert new recommendation before the form
                    form.parentNode.insertBefore(container, form);
              
                    popup.style.display = 'block';
                    form.reset();
                    setTimeout(() => {
                      popup.style.display = 'none';
                    }, 3000);
                  }
                });