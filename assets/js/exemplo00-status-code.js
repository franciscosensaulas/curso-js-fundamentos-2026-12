/*
HTTP Status Code:

Família 2xx é o caso de tipo deu boa
200     OK (o back-end retorna dados)
201     Created
204     No Content (OK, sem dados vindo do back-end)

Família 3xx 
304 Not Modified (o arquivo não foi modificado e utilizou o cache)

Família 4xx (Erro do lado do front-end)
400 Bad Request ocorre quando tem problema com os dados enviados
401 Unauthorized usuário não autenticado
403 Forbidden recurso não disponível(não autorizado) para o perfil/privilégio do usuário
404 Not found recurso não encontrado
405 Method Not Allowed tentantiva de fazer request utilizando o método (get/post/put/delete/patch) errado

Família 5xx (Erro do lado do back-end)
500 Internal Server Error ocorreu algum problema não tratado do lado do back-end

*/