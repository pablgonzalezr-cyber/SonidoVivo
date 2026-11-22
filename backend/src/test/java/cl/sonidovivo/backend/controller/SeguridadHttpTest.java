
package cl.sonidovivo.backend.controller;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import cl.sonidovivo.backend.config.SeguridadConfig;
import cl.sonidovivo.backend.dto.PedidoRequest;
import cl.sonidovivo.backend.dto.ProductoRequest;
import cl.sonidovivo.backend.model.RolUsuario;
import cl.sonidovivo.backend.model.Usuario;
import cl.sonidovivo.backend.repository.UsuarioRepository;
import cl.sonidovivo.backend.service.PedidoService;
import cl.sonidovivo.backend.service.ProductoService;
import java.time.Instant;
import java.util.List;
import java.util.Optional;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.security.oauth2.jwt.JwsHeader;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.ArgumentMatchers.isNull;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(
    controllers = {
        ProductoController.class,
        PedidoController.class
    },
    properties = {
        "security.jwt.secret=MDEyMzQ1Njc4OWFiY2RlZjAxMjM0NTY3ODlhYmNkZWY=",
        "security.jwt.issuer=sonido-vivo-backend"
    }
)
@Import(SeguridadConfig.class)
@EnableWebSecurity
class SeguridadHttpTest {


    @Autowired
    private MockMvc mvc;

    @Autowired
    private JwtEncoder jwtEncoder;

    @MockitoBean
    private UsuarioRepository usuarioRepository;

    @MockitoBean
    private ProductoService productoService;

    @MockitoBean
    private PedidoService pedidoService;

    private static final String PRODUCTO_JSON = """
        {
            "codigo": "GA999",
            "categoria": "Guitarras",
            "nombre": "Guitarra de prueba",
            "marca": "Yamaha",
            "modelo": "F310",
            "stock": 8,
            "precio": 129990,
            "descripcion": "Producto de prueba",
            "imagen": ""
        }
        """;

    private static final String PEDIDO_JSON = """
        {
            "tipoEntrega": "RETIRO",
            "direccion": "",
            "productos": [
                {
                    "codigo": "GA001",
                    "cantidad": 1,
                    "precioEsperado": 129990
                }
            ]
        }
        """;

   
    @BeforeEach
    void prepararUsuarios() {
        Usuario administrador = crearUsuario(RolUsuario.ADMIN);
        Usuario cliente = crearUsuario(RolUsuario.CLIENTE);
        Usuario vendedor = crearUsuario(RolUsuario.VENDEDOR);

        when(usuarioRepository.findById(1L))
            .thenReturn(Optional.of(administrador));

        when(usuarioRepository.findById(2L))
            .thenReturn(Optional.of(cliente));

        when(usuarioRepository.findById(3L))
            .thenReturn(Optional.of(vendedor));
    }


    private Usuario crearUsuario(RolUsuario rol) {
        Usuario usuario = mock(Usuario.class);

        when(usuario.isActivo()).thenReturn(true);
        when(usuario.getRol()).thenReturn(rol);

        return usuario;
    }

    private String token(long usuarioId, RolUsuario rol) {
        Instant ahora = Instant.now();

        JwtClaimsSet claims = JwtClaimsSet.builder()
            .issuer("sonido-vivo-backend")
            .issuedAt(ahora)
            .expiresAt(ahora.plusSeconds(3600))
            .subject(String.valueOf(usuarioId))
            .claim("rol", rol.name())
            .build();

        JwsHeader encabezado = JwsHeader
            .with(MacAlgorithm.HS256)
            .build();

        return jwtEncoder.encode(
            JwtEncoderParameters.from(
                encabezado,
                claims
            )
        ).getTokenValue();
    }

    private String adminToken() {
        return token(1L, RolUsuario.ADMIN);
    }

    private String clienteToken() {
        return token(2L, RolUsuario.CLIENTE);
    }

    private String vendedorToken() {
        return token(3L, RolUsuario.VENDEDOR);
    }

    @Test
    void catalogoPublicoPermiteConsultarSinToken()
            throws Exception {

        when(productoService.buscar(
            isNull(),
            isNull(),
            isNull(),
            isNull(),
            isNull(),
            eq("codigo")
        )).thenReturn(List.of());

        mvc.perform(get("/api/productos"))
            .andExpect(status().isOk());
    }

    @Test
    void crearProductoSinTokenDevuelve401()
            throws Exception {

        mvc.perform(post("/api/productos")
                .contentType(MediaType.APPLICATION_JSON)
                .content(PRODUCTO_JSON))
            .andExpect(status().isUnauthorized());
    }

    @Test
    void clienteNoPuedeCrearProductos()
            throws Exception {

        mvc.perform(post("/api/productos")
                .header(
                    HttpHeaders.AUTHORIZATION,
                    "Bearer " + clienteToken()
                )
                .contentType(MediaType.APPLICATION_JSON)
                .content(PRODUCTO_JSON))
            .andExpect(status().isForbidden());
    }

    @Test
    void adminPuedeCrearProductos()
            throws Exception {

        mvc.perform(post("/api/productos")
                .header(
                    HttpHeaders.AUTHORIZATION,
                    "Bearer " + adminToken()
                )
                .contentType(MediaType.APPLICATION_JSON)
                .content(PRODUCTO_JSON))
            .andExpect(status().isCreated());

        verify(productoService).crear(
            any(ProductoRequest.class),
            eq(1L)
        );
    }

    @Test
    void vendedorPuedeActualizarStock()
            throws Exception {

        mvc.perform(put("/api/productos/GA001/stock")
                .header(
                    HttpHeaders.AUTHORIZATION,
                    "Bearer " + vendedorToken()
                )
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                        "stock": 12
                    }
                    """))
            .andExpect(status().isOk());

        verify(productoService).actualizarStock(
            "GA001",
            12,
            3L
        );
    }

    @Test
    void clienteNoPuedeActualizarStock()
            throws Exception {

        mvc.perform(put("/api/productos/GA001/stock")
                .header(
                    HttpHeaders.AUTHORIZATION,
                    "Bearer " + clienteToken()
                )
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                        "stock": 12
                    }
                    """))
            .andExpect(status().isForbidden());
    }

    @Test
    void stockNegativoDevuelve400()
            throws Exception {

        mvc.perform(put("/api/productos/GA001/stock")
                .header(
                    HttpHeaders.AUTHORIZATION,
                    "Bearer " + vendedorToken()
                )
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                        "stock": -5
                    }
                    """))
            .andExpect(status().isBadRequest());
    }

    @Test
    void clientePuedeCrearPedido()
            throws Exception {

        mvc.perform(post("/api/pedidos")
                .header(
                    HttpHeaders.AUTHORIZATION,
                    "Bearer " + clienteToken()
                )
                .contentType(MediaType.APPLICATION_JSON)
                .content(PEDIDO_JSON))
            .andExpect(status().isCreated());

        verify(pedidoService).crear(
            eq(2L),
            any(PedidoRequest.class)
        );
    }

    @Test
    void vendedorNoPuedeCrearPedidos()
            throws Exception {

        mvc.perform(post("/api/pedidos")
                .header(
                    HttpHeaders.AUTHORIZATION,
                    "Bearer " + vendedorToken()
                )
                .contentType(MediaType.APPLICATION_JSON)
                .content(PEDIDO_JSON))
            .andExpect(status().isForbidden());
    }

    @Test
    void clientePuedeConsultarSuHistorial()
            throws Exception {

        when(pedidoService.obtenerMisPedidos(2L))
            .thenReturn(List.of());

        mvc.perform(get("/api/pedidos/mis")
                .header(
                    HttpHeaders.AUTHORIZATION,
                    "Bearer " + clienteToken()
                ))
            .andExpect(status().isOk());
    }

    @Test
    void adminNoPuedeConsultarHistorialDeCliente()
            throws Exception {

        mvc.perform(get("/api/pedidos/mis")
                .header(
                    HttpHeaders.AUTHORIZATION,
                    "Bearer " + adminToken()
                ))
            .andExpect(status().isForbidden());
    }

    @Test
    void vendedorPuedeListarTodosLosPedidos()
            throws Exception {

        when(pedidoService.listarTodos())
            .thenReturn(List.of());

        mvc.perform(get("/api/pedidos")
                .header(
                    HttpHeaders.AUTHORIZATION,
                    "Bearer " + vendedorToken()
                ))
            .andExpect(status().isOk());
    }

    @Test
    void clienteNoPuedeListarTodosLosPedidos()
            throws Exception {

        mvc.perform(get("/api/pedidos")
                .header(
                    HttpHeaders.AUTHORIZATION,
                    "Bearer " + clienteToken()
                ))
            .andExpect(status().isForbidden());
    }
}
