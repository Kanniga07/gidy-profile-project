// script.js
const API_URL = 'http://localhost:5000/profile';

document.addEventListener('DOMContentLoaded', () => {
    fetchProfile();
    document.getElementById('edit-btn').addEventListener('click', showEditForm);
    document.getElementById('edit-form').addEventListener('submit', saveProfile);
    document.getElementById('cancel-btn').addEventListener('click', hideEditForm);
    document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
});

async function fetchProfile() {
    try {
        const response = await fetch(API_URL);
        const profile = await response.json();
        displayProfile(profile);
    } catch (error) {
        console.error('Error fetching profile:', error);
    }
}

function displayProfile(profile) {
    document.getElementById('name').textContent = profile.name;
    document.getElementById('bio').textContent = profile.bio;
    document.getElementById('location').textContent = profile.location;
    document.getElementById('github').href = profile.github;
    document.getElementById('linkedin').href = profile.linkedin;
    document.getElementById('website').href = profile.website;
    // Update profile picture
    document.getElementById('profile-image').src = profile.profile_picture || 'https://via.placeholder.com/150';

    const skillsContainer = document.getElementById('skills');
    skillsContainer.innerHTML = '';
    if (profile.skills) {
        const skills = profile.skills.split(',').map(skill => skill.trim());
        skills.forEach(skill => {
            const tag = document.createElement('span');
            tag.className = 'skill-tag';
            tag.textContent = skill;
            skillsContainer.appendChild(tag);
        });
    }
}

function showEditForm() {
    const profile = {
        name: document.getElementById('name').textContent,
        bio: document.getElementById('bio').textContent,
        skills: Array.from(document.querySelectorAll('.skill-tag')).map(tag => tag.textContent).join(', '),
        github: document.getElementById('github').href,
        linkedin: document.getElementById('linkedin').href,
        location: document.getElementById('location').textContent,
        website: document.getElementById('website').href,
        profile_picture: document.getElementById('profile-image').src
    };

    document.getElementById('edit-picture-url').value = profile.profile_picture;
    document.getElementById('edit-name').value = profile.name;
    document.getElementById('edit-bio').value = profile.bio;
    document.getElementById('edit-skills').value = profile.skills;
    document.getElementById('edit-github').value = profile.github;
    document.getElementById('edit-linkedin').value = profile.linkedin;
    document.getElementById('edit-location').value = profile.location;
    document.getElementById('edit-website').value = profile.website;

    document.getElementById('profile-view').style.display = 'none';
    document.getElementById('edit-form').style.display = 'block';
}

async function saveProfile(event) {
    event.preventDefault();
    const updatedProfile = {
        name: document.getElementById('edit-name').value,
        bio: document.getElementById('edit-bio').value,
        skills: document.getElementById('edit-skills').value,
        github: document.getElementById('edit-github').value,
        linkedin: document.getElementById('edit-linkedin').value,
        location: document.getElementById('edit-location').value,
        website: document.getElementById('edit-website').value,
        profile_picture: document.getElementById('edit-picture-url').value
    };

    try {
        await fetch(API_URL, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updatedProfile)
        });
        displayProfile(updatedProfile);
        hideEditForm();
    } catch (error) {
        console.error('Error updating profile:', error);
    }
}

function hideEditForm() {
    document.getElementById('profile-view').style.display = 'block';
    document.getElementById('edit-form').style.display = 'none';
}

function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const button = document.getElementById('theme-toggle');
    button.textContent = document.body.classList.contains('dark-mode') ? 'Light Mode' : 'Dark Mode';
}