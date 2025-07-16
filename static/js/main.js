// Configurações globais
let siteConfig = {}

// Carregar configurações do site
async function loadSiteConfig() {
  try {
    const response = await fetch("/api/config")
    siteConfig = await response.json()
    updateSiteConfig()
  } catch (error) {
    console.error("Erro ao carregar configurações:", error)
  }
}

// Atualizar elementos com configurações
function updateSiteConfig() {
  // Atualizar links do WhatsApp
  const whatsappElements = document.querySelectorAll("#whatsapp-btn, #whatsapp-float, #footer-whatsapp")
  whatsappElements.forEach((el) => {
    if (siteConfig.whatsapp_number) {
      el.href = `https://wa.me/${siteConfig.whatsapp_number}?text=Olá! Vim pelo site da YBYRÁ`
    }
  })

  // Atualizar link do Instagram
  const instagramElement = document.querySelector("#footer-instagram")
  if (instagramElement && siteConfig.instagram_link) {
    instagramElement.href = siteConfig.instagram_link
  }

  // Atualizar banner (se existir)
  const heroSection = document.querySelector(".hero-section")
  if (heroSection && siteConfig.banner_image) {
    heroSection.style.backgroundImage = `linear-gradient(rgba(46, 125, 50, 0.7), rgba(46, 125, 50, 0.5)), url('${siteConfig.banner_image}')`
    heroSection.style.backgroundSize = "cover"
    heroSection.style.backgroundPosition = "center"
    heroSection.style.backgroundRepeat = "no-repeat"
  }
}

// Carregar produtos em destaque na home - NOVO LAYOUT
async function loadFeaturedProducts() {
  try {
    const response = await fetch("/api/products")
    const products = await response.json()

    const container = document.getElementById("featured-products")
    if (!container) return

    // Mostrar apenas os 3 primeiros produtos
    const featuredProducts = products.slice(0, 3)

    container.innerHTML = featuredProducts
      .map(
        (product) => `
            <div class="product-card hover-card" onclick="window.location.href='/produto/${product.id}'">
                <img src="${product.image_url || "/placeholder.svg?height=280&width=320"}" 
                     class="card-img-top" alt="${product.name}">
                <div class="card-body text-center">
                    <h5 class="card-title elegant-title">
                        ${product.name}
                    </h5>
                    <p class="card-text">${product.description || ""}</p>
                    <a href="${product.whatsapp_link || "#"}" 
                       class="btn btn-primary"
                       onclick="event.stopPropagation();">
                        <i class="fab fa-whatsapp me-1"></i>Ir para a Loja
                    </a>
                </div>
            </div>
        `,
      )
      .join("")
  } catch (error) {
    console.error("Erro ao carregar produtos:", error)
    const container = document.getElementById("featured-products")
    if (container) {
      container.innerHTML = `
                <div class="col-12 text-center">
                    <div class="alert alert-warning organic-card">
                        <i class="fas fa-exclamation-triangle me-2"></i>
                        Erro ao carregar produtos. Tente novamente mais tarde.
                    </div>
                </div>
            `
    }
  }
}

// Carregar todos os produtos (página de produtos)
async function loadAllProducts() {
  try {
    const response = await fetch("/api/products")
    const products = await response.json()

    const container = document.getElementById("products-container")
    if (!container) return

    if (products.length === 0) {
      container.innerHTML = `
                <div class="col-12 text-center">
                    <div class="alert alert-info organic-card">
                        <i class="fas fa-info-circle me-2"></i>
                        Nenhum produto encontrado.
                    </div>
                </div>
            `
      return
    }

    container.innerHTML = products
      .map(
        (product) => `
            <div class="col-lg-4 col-md-6 mb-4">
                <div class="card product-card border-0 shadow-sm h-100 hover-card organic-card">
                    <img src="${product.image_url || "/placeholder.svg?height=250&width=300"}" 
                         class="card-img-top" alt="${product.name}"
                         onclick="window.location.href='/produto/${product.id}'" style="height: 250px; object-fit: cover; border-radius: 20px 20px 0 0;">
                    <div class="card-body d-flex flex-column text-center">
                        <h5 class="card-title text-primary elegant-title" onclick="window.location.href='/produto/${product.id}'" style="cursor: pointer;">
                            ${product.name}
                        </h5>
                        <p class="card-text text-muted flex-grow-1">${product.description || ""}</p>
                        <div class="mt-auto">
                            <a href="${product.whatsapp_link || "#"}" 
                               class="btn btn-primary">
                                <i class="fab fa-whatsapp me-1"></i>Ir para a Loja
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        `,
      )
      .join("")
  } catch (error) {
    console.error("Erro ao carregar produtos:", error)
  }
}

// Carregar detalhes de um produto específico
async function loadProductDetail() {
  const productId = window.location.pathname.split("/").pop()

  try {
    const response = await fetch(`/api/products/${productId}`)
    const product = await response.json()

    const container = document.getElementById("product-detail-container")
    if (!container) return

    if (product.error) {
      container.innerHTML = `
                <div class="alert alert-danger organic-card">
                    <i class="fas fa-exclamation-triangle me-2"></i>
                    Produto não encontrado.
                </div>
            `
      return
    }

    container.innerHTML = `
            <div class="row">
                <div class="col-lg-6 mb-4">
                    <img src="${product.image_url || "/placeholder.svg?height=400&width=400"}" 
                         class="product-detail-image w-100" alt="${product.name}">
                </div>
                <div class="col-lg-6">
                    <h1 class="display-5 text-primary mb-3 elegant-title">${product.name}</h1>
                    <p class="lead text-muted mb-4">${product.description || ""}</p>
                    <div class="organic-card mb-4">
                        <p class="handwritten text-accent mb-3">
                            "Cada peça é única, feita à mão com amor e respeito pelos ciclos da natureza."
                        </p>
                    </div>
                    <a href="${product.whatsapp_link || "#"}" 
                       class="btn btn-primary btn-lg px-5 mb-4">
                        <i class="fab fa-whatsapp me-2"></i>Ir para a Loja
                    </a>
                    <hr class="my-4">
                    <div class="row text-center">
                        <div class="col-4">
                            <i class="fas fa-leaf text-primary fa-2x mb-2"></i>
                            <p class="small">100% Natural</p>
                        </div>
                        <div class="col-4">
                            <i class="fas fa-heart text-accent fa-2x mb-2"></i>
                            <p class="small">Feito à Mão</p>
                        </div>
                        <div class="col-4">
                            <i class="fas fa-gem text-secondary fa-2x mb-2"></i>
                            <p class="small">Peça Única</p>
                        </div>
                    </div>
                </div>
            </div>
        `

    // Atualizar título da página
    document.title = `${product.name} - YBYRÁ Biojoias`
  } catch (error) {
    console.error("Erro ao carregar produto:", error)
  }
}

// Carregar textos institucionais
async function loadInstitutionalContent() {
  try {
    const response = await fetch("/api/config")
    const config = await response.json()

    // Página Sobre
    const aboutContent = document.getElementById("about-content")
    if (aboutContent) {
      aboutContent.innerHTML = `<p>${config.about_text || "Conteúdo em construção..."}</p>`
    }

    // Página Sementes
    const sementesContent = document.getElementById("sementes-content")
    if (sementesContent) {
      sementesContent.innerHTML = `<p>${config.sementes_text || "Conteúdo em construção..."}</p>`
    }

    // Página Impacto
    const impactoContent = document.getElementById("impacto-content")
    if (impactoContent) {
      impactoContent.innerHTML = `<p>${config.impacto_text || "Conteúdo em construção..."}</p>`
    }
  } catch (error) {
    console.error("Erro ao carregar conteúdo institucional:", error)
  }
}

// Funções de utilidade
function showLoading(element) {
  element.classList.add("loading")
}

function hideLoading(element) {
  element.classList.remove("loading")
}

function showAlert(message, type = "info") {
  const alertDiv = document.createElement("div")
  alertDiv.className = `alert alert-${type} alert-dismissible fade show position-fixed organic-card`
  alertDiv.style.top = "20px"
  alertDiv.style.right = "20px"
  alertDiv.style.zIndex = "9999"
  alertDiv.style.maxWidth = "400px"
  alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `

  document.body.appendChild(alertDiv)

  // Auto remover após 5 segundos
  setTimeout(() => {
    if (alertDiv.parentNode) {
      alertDiv.remove()
    }
  }, 5000)
}

// Carregar logotipo dinamicamente
async function loadLogo() {
  try {
    const response = await fetch("/api/config")
    const config = await response.json()

    if (config.logo_url) {
      const logoElements = document.querySelectorAll(".navbar-brand img")
      logoElements.forEach((logo) => {
        logo.src = config.logo_url
      })
    }
  } catch (error) {
    console.error("Erro ao carregar logotipo:", error)
  }
}

// Função para otimizar carregamento de imagens
function optimizeImageLoading() {
  const images = document.querySelectorAll(".section-image")

  images.forEach((img) => {
    img.addEventListener("load", function () {
      this.style.opacity = "1"
    })

    img.addEventListener("error", function () {
      this.src = "/placeholder.svg?height=400&width=600"
      this.alt = "Imagem não encontrada"
    })
  })
}

// Inicialização quando a página carrega
document.addEventListener("DOMContentLoaded", () => {
  // Carregar configurações
  loadSiteConfig()

  // Verificar qual página estamos e carregar o conteúdo apropriado
  const path = window.location.pathname

  if (path === "/") {
    loadFeaturedProducts()
  } else if (path === "/produtos") {
    loadAllProducts()
  } else if (path.startsWith("/produto/")) {
    loadProductDetail()
  } else if (path === "/sobre" || path === "/proposito" || path === "/sustentabilidade") {
    loadInstitutionalContent()
  }

  // Smooth scrolling para links internos
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute("href"))
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    })
  })

  // Animações ao scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("fade-in-up")
      }
    })
  }, observerOptions)

  // Observar cards para animação
  document.querySelectorAll(".hover-card").forEach((card) => {
    observer.observe(card)
  })

  // Marcar link ativo na navegação
  const currentPath = window.location.pathname
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.remove("active")
    if (link.getAttribute("href") === currentPath) {
      link.classList.add("active")
    }
  })
})

// Carregar logo ao inicializar qualquer página
document.addEventListener("DOMContentLoaded", () => {
  loadLogo()

  // Recarregar logo a cada 30 segundos para atualizações em tempo real
  setInterval(loadLogo, 30000)
})

// Aplicar otimizações ao carregar a página
document.addEventListener("DOMContentLoaded", optimizeImageLoading)

// Funções globais para admin
window.YbyraAdmin = {
  showAlert,
  showLoading,
  hideLoading,
}
