<template>
    <section class="card">
        <div class="card-header">
            <h2>Respuestas</h2>
        </div>
        <div class="card-body">
            <div class="table-responsive">
                <table class="table custom-table">
                    <thead>
                        <tr>
                            <th>Numero de Pregunta</th>
                            <th>Respuesta</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>1</td>
                            <td>a</td>
                        </tr>
                        <tr>
                            <td>2</td>
                            <td>a, c</td>
                        </tr>
                        <tr>
                            <td>3</td>
                            <td>b</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </section>
</template>

<script>
export default {
    name: 'Respuestas', // cambiá el nombre si querés  

    components: {

    },
    props: {

    },
    data() {
        return {

        };
    },
    // Propiedades computadas  
    computed: {

    },

    // Métodos  
    methods: {

    },
} 
</script>


<style scoped>
.card-header {
    background-color: #f7d5ed;
    color: black;
}

.custom-table th, .custom-table td {
    background-color: #eaeaea;
    border: 2px solid #141313;
    padding-left: 25px;
}

</style>