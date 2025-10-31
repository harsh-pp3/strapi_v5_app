export default {
  register(/*{ strapi }*/) {},

  bootstrap({ strapi }) {
    // Force register GitHub content types for API access
    // Force register GitHub API access immediately
    const registerGitHubAPI = async () => {
      try {
        const repoContentType = strapi.contentTypes['api::github-repository.github-repository'];
        const fileContentType = strapi.contentTypes['api::github-html-file.github-html-file'];
        
        if (repoContentType && fileContentType) {
          console.log('🔧 🔧 🔧 FORCE REGISTERING GITHUB API ACCESS 🔧 🔧 🔧');
          
          // Force register permissions
          const permissions = [
            { uid: 'api::github-repository.github-repository.find', displayName: 'Find GitHub Repositories' },
            { uid: 'api::github-repository.github-repository.findOne', displayName: 'Find One GitHub Repository' },
            { uid: 'api::github-repository.github-repository.create', displayName: 'Create GitHub Repository' },
            { uid: 'api::github-repository.github-repository.update', displayName: 'Update GitHub Repository' },
            { uid: 'api::github-repository.github-repository.delete', displayName: 'Delete GitHub Repository' },
            { uid: 'api::github-html-file.github-html-file.find', displayName: 'Find GitHub HTML Files' },
            { uid: 'api::github-html-file.github-html-file.findOne', displayName: 'Find One GitHub HTML File' },
            { uid: 'api::github-html-file.github-html-file.create', displayName: 'Create GitHub HTML File' },
            { uid: 'api::github-html-file.github-html-file.update', displayName: 'Update GitHub HTML File' },
            { uid: 'api::github-html-file.github-html-file.delete', displayName: 'Delete GitHub HTML File' }
          ];
          
          if (strapi.admin?.services?.permission?.actionProvider) {
            for (const permission of permissions) {
              try {
                await strapi.admin.services.permission.actionProvider.register({
                  section: 'contentTypes',
                  displayName: permission.displayName,
                  uid: permission.uid,
                  category: 'github'
                });
                console.log(`✅ Registered: ${permission.uid}`);
              } catch (e) {
                console.log(`⚠️ Already exists: ${permission.uid}`);
              }
            }
            console.log('🎉 🎉 🎉 GITHUB API PERMISSIONS REGISTERED! Check Settings > API Tokens 🎉 🎉 🎉');
          }
        } else {
          console.log('⚠️ GitHub content types not found yet, will retry...');
          setTimeout(registerGitHubAPI, 2000);
        }
      } catch (error) {
        console.error('❌ Error registering GitHub API:', error.message);
        setTimeout(registerGitHubAPI, 2000);
      }
    };
    
    // Try multiple times to ensure registration
    setTimeout(registerGitHubAPI, 1000);
    setTimeout(registerGitHubAPI, 3000);
    setTimeout(registerGitHubAPI, 5000);
  },
};