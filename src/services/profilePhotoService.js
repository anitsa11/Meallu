import { Directory, File, Paths } from 'expo-file-system';

// Profile photo directory

function getPhotoDirectory(userId) {
    return new Directory(
        Paths.document,
        'profile-photos',
        userId
    );
}

// Get profile photo

export function getProfilePhoto(userId) {
    const directory = getPhotoDirectory(userId);

    if (!directory.exists) {
        return null;
    }

    const photos = directory.list()
        .filter(item => item instanceof File)
        .sort((a, b) => b.name.localeCompare(a.name));

    return photos[0]?.uri || null;
}

// Save profile photo

export function saveProfilePhoto(userId, imageUri) {
    const directory = getPhotoDirectory(userId);

    directory.create({
        intermediates: true,
        idempotent: true
    });

    const source = new File(imageUri);
    const extension = source.extension || '.jpg';

    const destination = new File(
        directory,
        `profile-${Date.now()}${extension}`
    );

    source.copy(destination);

    // Remove previous photos

    directory.list().forEach(item => {
        if (
            item instanceof File &&
            item.uri !== destination.uri
        ) {
            item.delete();
        }
    });

    return destination.uri;
}

// Remove profile photo

export function removeProfilePhoto(userId) {
    const directory = getPhotoDirectory(userId);

    if (directory.exists) {
        directory.delete();
    }
}