const username = 'ogiansouza';

async function carregarPerfil() {
    const avatar = document.getElementById('profile-avatar');
    const nome = document.getElementById('profile-name');
    const usuario = document.getElementById('profile-username');
    const repositorios = document.getElementById('repositories');
    const seguidores = document.getElementById('followers');
    const seguindo = document.getElementById('following');
    const link = document.getElementById('profile-link');
    const mensagemErro = document.getElementById('error-message');

    try {
        const resposta = await fetch(`https://api.github.com/users/${username}`);

        if (!resposta.ok) {
            throw new Error('Não foi possível carregar os dados do perfil.');
        }

        const dados = await resposta.json();

        avatar.src = dados.avatar_url;
        avatar.alt = `Foto de perfil de ${dados.login}`;
        nome.textContent = dados.name || dados.login;
        usuario.textContent = `@${dados.login}`;
        repositorios.textContent = dados.public_repos;
        seguidores.textContent = dados.followers;
        seguindo.textContent = dados.following;
        link.href = dados.html_url;
    } catch (erro) {
        console.error('Erro ao buscar o perfil:', erro);
        nome.textContent = 'Não foi possível carregar o perfil';
        mensagemErro.textContent = 'Verifique sua conexão e tente novamente.';
    }
}

carregarPerfil();
